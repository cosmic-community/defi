import Link from 'next/link'
import { getMetafieldValue } from '@/lib/cosmic'
import { formatAmount, formatDataAge, formatUtc, getNetworkRef, isTruthy, profitClass } from '@/lib/format'
import StatusBadge from '@/components/StatusBadge'
import DemoBadge from '@/components/DemoBadge'
import type { Network, ScanResult } from '@/types'

interface ScanResultCardProps {
  scan: ScanResult
  networks?: Network[]
}

export default function ScanResultCard({ scan, networks = [] }: ScanResultCardProps) {
  const m = scan.metadata
  const network = getNetworkRef(m?.network, networks)

  return (
    <Link
      href={`/scans/${scan.slug}`}
      className="group flex flex-col gap-3 rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 transition hover:border-emerald-500/40 hover:bg-zinc-900"
    >
      <div className="flex flex-wrap items-center gap-2">
        {isTruthy(m?.demo_data) && <DemoBadge />}
        <StatusBadge value={getMetafieldValue(m?.classification)} />
        {network?.title && <span className="text-xs text-zinc-400">{network.title}</span>}
      </div>
      <h3 className="font-semibold leading-snug group-hover:text-emerald-300">{scan.title}</h3>
      <dl className="grid grid-cols-2 gap-2 text-xs">
        <div>
          <dt className="text-zinc-500">البلوك</dt>
          <dd className="font-mono" dir="ltr">{getMetafieldValue(m?.block_number) || '—'}</dd>
        </div>
        <div>
          <dt className="text-zinc-500">عمر البيانات</dt>
          <dd className="font-mono" dir="ltr">{formatDataAge(m?.data_age_ms)}</dd>
        </div>
        <div className="col-span-2">
          <dt className="text-zinc-500">الرصد</dt>
          <dd className="font-mono" dir="ltr">{formatUtc(m?.observed_at)}</dd>
        </div>
      </dl>
      <div className="mt-auto flex items-end justify-between border-t border-zinc-800 pt-3">
        <span className="text-xs text-zinc-500">الصافي (محاكى)</span>
        <span className={`font-mono text-lg font-semibold ${profitClass(m?.net_profit)}`} dir="ltr">
          {formatAmount(m?.net_profit)}
        </span>
      </div>
    </Link>
  )
}