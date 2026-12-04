import { createBucketClient } from '@cosmicjs/sdk'
import { getCosmic } from '@/lib/cosmic-preview'
import type { Network, DexAdapter, ScanResult } from '@/types'

// Write client (kept for future mutations; reads go through getCosmic())
export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return ''
  if (typeof field === 'string') return field
  if (typeof field === 'number' || typeof field === 'boolean') return String(field)
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value)
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key)
  }
  return ''
}

const PROPS: string[] = ['id', 'slug', 'title', 'type', 'metadata', 'created_at', 'modified_at']

async function findAll<T>(type: string): Promise<T[]> {
  try {
    const { cosmic: client, previewToken } = await getCosmic()
    const query = client.objects.find({ type }).props(PROPS).depth(1).limit(1000)
    const response = previewToken ? await query.status('any') : await query
    return ((response as { objects?: unknown[] }).objects ?? []) as T[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    console.error(`Failed to fetch ${type}:`, error)
    return []
  }
}

async function findBySlug<T>(type: string, slug: string): Promise<T | null> {
  try {
    const { cosmic: client, previewToken } = await getCosmic()
    const query = client.objects.findOne({ type, slug }).props(PROPS).depth(1)
    const response = previewToken ? await query.status('any') : await query
    const object = (response as { object?: unknown }).object
    return object ? (object as T) : null
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    console.error(`Failed to fetch ${type}/${slug}:`, error)
    return null
  }
}

function dateValue(raw: unknown, fallback: string): number {
  const text = getMetafieldValue(raw) || fallback
  const time = Date.parse(text)
  return Number.isNaN(time) ? 0 : time
}

export async function getNetworks(): Promise<Network[]> {
  const items = await findAll<Network>('networks')
  return items.sort((a, b) => a.title.localeCompare(b.title))
}

export async function getNetwork(slug: string): Promise<Network | null> {
  return findBySlug<Network>('networks', slug)
}

export async function getAdapters(): Promise<DexAdapter[]> {
  const items = await findAll<DexAdapter>('dex-adapters')
  return items.sort((a, b) => a.title.localeCompare(b.title))
}

export async function getScanResults(): Promise<ScanResult[]> {
  const items = await findAll<ScanResult>('scan-results')
  return items.sort(
    (a, b) =>
      dateValue(b.metadata?.observed_at, b.modified_at) -
      dateValue(a.metadata?.observed_at, a.modified_at)
  )
}

export async function getScanResult(slug: string): Promise<ScanResult | null> {
  return findBySlug<ScanResult>('scan-results', slug)
}