import Link from 'next/link'
import { getMetafieldValue } from '@/lib/cosmic'
import { formatDate, isTruthy } from '@/lib/format'
import StatusBadge from '@/components/StatusBadge'
import type { Network } from '@/types'

export default function NetworkCard({ network }: { network: Network }) {
  const m = network.metadata
  return (
    <Link
      href={`/networks/${network.slug}`}
      className="flex flex-col gap-3 rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 transition hover:border-emerald-500/40"
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-lg font-semibold">{network.title}</h3>
        <StatusBadge value={getMetafieldValue(m?.coverage_status)} />
      </div>
      <dl className="grid grid-cols-3 gap-2 text-xs">
        <div>
          <dt className="text-zinc-500">Chain ID</dt>
          <dd className="font-mono" dir="ltr">{getMetafieldValue(m?.chain_id) || '—'}</dd>
        </div>
        <div>
          <dt className="text-zinc-500">رسوم L2</dt>
          <dd>{isTruthy(m?.l2_data_fee) ? 'نعم' : 'لا'}</dd>
        </div>
        <div>
          <dt className="text-zinc-500">آخر تحقق</dt>
          <dd className="font-mono" dir="ltr">{formatDate(m?.last_verified)}</dd>
        </div>
      </dl>
    </Link>
  )
}