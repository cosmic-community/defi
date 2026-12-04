// app/networks/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getNetwork, getAdapters, getScanResults, getMetafieldValue } from '@/lib/cosmic'
import { formatDate, isTruthy, matchesNetwork } from '@/lib/format'
import StatusBadge from '@/components/StatusBadge'
import AdapterCard from '@/components/AdapterCard'
import ScanResultCard from '@/components/ScanResultCard'

export const dynamic = 'force-dynamic'

export default async function NetworkDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const network = await getNetwork(slug)
  if (!network) notFound()

  const [adapters, scans] = await Promise.all([getAdapters(), getScanResults()])
  const netAdapters = adapters.filter((a) => matchesNetwork(a.metadata?.network, network))
  const netScans = scans.filter((s) => matchesNetwork(s.metadata?.network, network))
  const notes = getMetafieldValue(network.metadata?.notes)

  return (
    <div className="space-y-10">
      <meta name="cosmic-context" content={JSON.stringify({ object_id: network.id, object_type: network.type })} />
      <Link href="/networks" className="text-sm text-zinc-400 hover:text-zinc-200">→ كل الشبكات</Link>
      <header className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-bold">{network.title}</h1>
          <StatusBadge value={getMetafieldValue(network.metadata?.coverage_status)} />
        </div>
        <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <dt className="text-xs text-zinc-500">معرّف السلسلة</dt>
            <dd className="font-mono text-lg" dir="ltr">{getMetafieldValue(network.metadata?.chain_id) || '—'}</dd>
          </div>
          <div>
            <dt className="text-xs text-zinc-500">رسوم بيانات L2</dt>
            <dd className="text-lg">{isTruthy(network.metadata?.l2_data_fee) ? 'نعم — تُخصم من الصافي' : 'لا'}</dd>
          </div>
          <div>
            <dt className="text-xs text-zinc-500">آخر تحقق</dt>
            <dd className="font-mono text-lg" dir="ltr">{formatDate(network.metadata?.last_verified)}</dd>
          </div>
        </dl>
        {notes && <p className="mt-6 whitespace-pre-line leading-relaxed text-zinc-300">{notes}</p>}
      </header>

      <section>
        <h2 className="mb-4 text-xl font-bold">المحوّلات ({netAdapters.length})</h2>
        {netAdapters.length === 0 ? (
          <p className="text-zinc-400">لا توجد محوّلات مسجلة لهذه الشبكة.</p>
        ) : (
          <div className="grid gap-4 lg:grid-cols-2">
            {netAdapters.map((a) => <AdapterCard key={a.id} adapter={a} />)}
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-4 text-xl font-bold">نتائج المسح ({netScans.length})</h2>
        {netScans.length === 0 ? (
          <p className="text-zinc-400">لا توجد نتائج مؤهلة أو مرصودة لهذه الشبكة.</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {netScans.map((s) => <ScanResultCard key={s.id} scan={s} />)}
          </div>
        )}
      </section>
    </div>
  )
}