import { getMetafieldValue } from '@/lib/cosmic'
import type { Classification, CostRow, Network, NetworkRef, PathLeg, VerificationStatus } from '@/types'

export const CLASSIFICATIONS: Classification[] = ['Observed Spread', 'Candidate', 'Simulated Success', 'Rejected']
export const VERIFICATION_STATUSES: VerificationStatus[] = ['Verified', 'Pending', 'Unverified']

const LABELS: Record<string, string> = {
  Covered: 'مغطاة',
  Planned: 'مخطط لها',
  'Not Covered': 'غير مغطاة',
  Verified: 'موثّق',
  Pending: 'قيد التحقق',
  Unverified: 'غير موثّق',
  'Observed Spread': 'فرق مرصود',
  Candidate: 'مرشح',
  'Simulated Success': 'محاكاة ناجحة',
  Rejected: 'مرفوض',
}

export function statusLabel(value: string): string {
  return LABELS[value] ?? value
}

const COST_LABELS: Record<string, string> = {
  gas: 'الغاز',
  gas_cost: 'الغاز',
  l2_data_fee: 'رسوم بيانات L2',
  priority_fee: 'رسوم الأولوية',
  submission_fee: 'رسوم الإرسال',
  flash_loan_fee: 'رسوم القرض الفوري',
  loan_fee: 'رسوم القرض',
}

export function costLabel(key: string): string {
  return COST_LABELS[key] ?? key
}

export function firstParam(v: string | string[] | undefined): string {
  if (Array.isArray(v)) return v[0] ?? ''
  return v ?? ''
}

export function toNumber(v: unknown): number | null {
  const text = getMetafieldValue(v).trim()
  if (text === '') return null
  const n = Number(text)
  return Number.isFinite(n) ? n : null
}

export function formatAmount(v: unknown): string {
  const n = toNumber(v)
  if (n === null) return getMetafieldValue(v) || '—'
  return n.toLocaleString('en-US', { maximumFractionDigits: 8 })
}

export function profitClass(v: unknown): string {
  const n = toNumber(v)
  if (n === null || n === 0) return 'text-zinc-300'
  return n > 0 ? 'text-emerald-400' : 'text-rose-400'
}

export function formatUtc(v: unknown): string {
  const raw = getMetafieldValue(v)
  if (!raw) return '—'
  const d = new Date(raw)
  if (Number.isNaN(d.getTime())) return raw
  return `${d.toISOString().replace('T', ' ').slice(0, 19)} UTC`
}

export function formatDate(v: unknown): string {
  const raw = getMetafieldValue(v)
  if (!raw) return '—'
  const d = new Date(raw)
  if (Number.isNaN(d.getTime())) return raw
  return d.toISOString().slice(0, 10)
}

export function formatDataAge(v: unknown): string {
  const n = toNumber(v)
  if (n === null) return '—'
  if (n < 1000) return `${n} ms`
  return `${(n / 1000).toFixed(1)} s`
}

export function isTruthy(v: unknown): boolean {
  if (v === true) return true
  const t = getMetafieldValue(v).toLowerCase()
  return t === 'true' || t === 'yes' || t === '1' || t === 'نعم'
}

export function recheckLabel(v: unknown): string {
  if (v === true) return 'استمرت'
  if (v === false) return 'لم تستمر'
  return getMetafieldValue(v) || 'لم يُفحص'
}

export function parseJson(raw: unknown): unknown {
  if (typeof raw === 'string') {
    const t = raw.trim()
    if (!t) return null
    try {
      return JSON.parse(t) as unknown
    } catch {
      return null
    }
  }
  return raw ?? null
}

function str(v: unknown): string {
  if (v === null || v === undefined) return ''
  if (typeof v === 'object') return JSON.stringify(v)
  return String(v)
}

export function parsePath(raw: unknown): PathLeg[] {
  const data = parseJson(raw)
  let arr: unknown[] = []
  if (Array.isArray(data)) arr = data
  else if (data && typeof data === 'object') {
    const legs = (data as { legs?: unknown }).legs
    if (Array.isArray(legs)) arr = legs
  }
  return arr
    .filter((x): x is Record<string, unknown> => typeof x === 'object' && x !== null)
    .map((o) => ({
      dex: str(o.dex),
      pool: str(o.pool),
      tokenIn: str(o.tokenIn ?? o.token_in),
      tokenOut: str(o.tokenOut ?? o.token_out),
      amountOut: str(o.amountOut ?? o.amount_out),
    }))
}

export function parseCostBreakdown(raw: unknown): CostRow[] {
  const data = parseJson(raw)
  if (Array.isArray(data)) {
    return data.map((item, i) => {
      if (item && typeof item === 'object') {
        const o = item as Record<string, unknown>
        const label = o.label ?? o.name ?? o.item ?? o.type ?? `#${i + 1}`
        const value = o.value ?? o.amount ?? o.cost ?? o
        return { label: costLabel(str(label)), value: str(value) }
      }
      return { label: `#${i + 1}`, value: str(item) }
    })
  }
  if (data && typeof data === 'object') {
    return Object.entries(data as Record<string, unknown>).map(([k, v]) => ({
      label: costLabel(k),
      value: str(v),
    }))
  }
  return []
}

export function getNetworkRef(field: unknown, networks: Network[] = []): NetworkRef | null {
  if (!field) return null
  if (typeof field === 'string') {
    const found = networks.find((n) => n.id === field || n.slug === field)
    return found ? { id: found.id, slug: found.slug, title: found.title } : { id: field, slug: '', title: field }
  }
  if (typeof field === 'object') {
    const o = field as Partial<NetworkRef>
    return { id: o.id ?? '', slug: o.slug ?? '', title: o.title ?? '' }
  }
  return null
}

export function matchesNetwork(field: unknown, network: Network): boolean {
  const ref = getNetworkRef(field)
  if (!ref) return false
  return ref.id === network.id || (ref.slug !== '' && ref.slug === network.slug) || ref.id === network.slug
}