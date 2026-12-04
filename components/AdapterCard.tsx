import Link from 'next/link'
import { getMetafieldValue } from '@/lib/cosmic'
import { formatDate, getNetworkRef } from '@/lib/format'
import StatusBadge from '@/components/StatusBadge'
import AddressDisplay from '@/components/AddressDisplay'
import type { DexAdapter, Network } from '@/types'

interface AdapterCardProps {
  adapter: DexAdapter
  networks?: Network[]
}

export default function AdapterCard({ adapter, networks = [] }: AdapterCardProps) {
  const m = adapter.metadata
  const network = getNetworkRef(m?.network, networks)
  const sourceUrl = getMetafieldValue(m?.source_url)
  const unverified = getMetafieldValue(m?.unverified_notes)

  return (
    <article className="flex flex-col gap-3 rounded-xl border border-zinc-800 bg-zinc-900/60 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-lg font-semibold">{adapter.title}</h3>
        <StatusBadge value={getMetafieldValue(m?.verification_status)} />
      </div>
      <div className="flex flex-wrap gap-2 text-xs">
        {network?.slug ? (
          <Link href={`/networks/${network.slug}`} className="rounded bg-zinc-800 px-2 py-0.5 text-zinc-300 hover:text-emerald-300">
            {network.title}
          </Link>
        ) : network?.title ? (
          <span className="rounded bg-zinc-800 px-2 py-0.5 text-zinc-300">{network.title}</span>
        ) : null}
        {getMetafieldValue(m?.protocol_type) && (
          <span className="rounded bg-zinc-800 px-2 py-0.5 font-mono text-zinc-400" dir="ltr">{getMetafieldValue(m?.protocol_type)}</span>
        )}
      </div>
      <dl className="space-y-2 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <dt className="w-16 text-zinc-500">Factory</dt>
          <dd><AddressDisplay address={getMetafieldValue(m?.factory_address)} /></dd>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <dt className="w-16 text-zinc-500">Quoter</dt>
          <dd><AddressDisplay address={getMetafieldValue(m?.quoter_address)} /></dd>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <dt className="w-16 text-zinc-500">تاريخ التحقق</dt>
          <dd className="font-mono" dir="ltr">{formatDate(m?.verified_on)}</dd>
        </div>
      </dl>
      {unverified && (
        <p className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-2 text-xs text-amber-200">
          غير مؤكد: {unverified}
        </p>
      )}
      {sourceUrl && (
        <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-auto text-xs text-emerald-400 hover:underline">
          المصدر الرسمي ↗
        </a>
      )}
    </article>
  )
}