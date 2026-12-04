// app/scans/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getScanResult, getNetworks, getMetafieldValue } from '@/lib/cosmic'
import {
  formatAmount, formatDataAge, formatUtc, getNetworkRef, isTruthy,
  parseCostBreakdown, parsePath, profitClass, recheckLabel,
} from '@/lib/format'
import StatusBadge from '@/components/StatusBadge'
import DemoBadge from '@/components/DemoBadge'
import AddressDisplay from '@/components/AddressDisplay'
import RouteVisualization from '@/components/RouteVisualization'
import CostBreakdownTable from '@/components/CostBreakdownTable'

export const dynamic = 'force-dynamic'

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-zinc-800 bg-zinc-950/60 p-3">
      <dt className="text-xs text-zinc-500">{label}</dt>
      <dd className="mt-1 text-sm">{children}</dd>
    </div>
  )
}

export default async function ScanDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const scan = await getScanResult(slug)
  if (!scan) notFound()

  const networks = await getNetworks()
  const m = scan.metadata
  const network = getNetworkRef(m?.network, networks)
  const legs = parsePath(m?.path)
  const costs = parseCostBreakdown(m?.cost_breakdown)
  const notes = getMetafieldValue(m?.notes)
  const simStatus = getMetafieldValue(m?.simulation_status)

  return (
    <div className="space-y-8">
      <meta name="cosmic-context" content={JSON.stringify({ object_id: scan.id, object_type: scan.type })} />
      <Link href="/scans" className="text-sm text-zinc-400 hover:text-zinc-200">→ كل النتائج</Link>

      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          {isTruthy(m?.demo_data) && <DemoBadge large />}
          <StatusBadge value={getMetafieldValue(m?.classification)} />
          {simStatus && <StatusBadge value={simStatus} prefix="المحاكاة: " />}
        </div>
        <h1 className="text-2xl font-bold sm:text-3xl">{scan.title}</h1>
        <p className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-200">
          الصافي أدناه ناتج محاكاة/عرض أسعار عند البلوك المذكور، وليس ربحاً محققاً قبل التسوية الفعلية.
        </p>
      </header>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5">
          <p className="text-xs text-zinc-500">الإجمالي</p>
          <p className={`mt-1 font-mono text-2xl ${profitClass(m?.gross_profit)}`} dir="ltr">{formatAmount(m?.gross_profit)}</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5">
          <p className="text-xs text-zinc-500">إجمالي التكاليف</p>
          <p className="mt-1 font-mono text-2xl text-amber-300" dir="ltr">{formatAmount(m?.total_costs)}</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5">
          <p className="text-xs text-zinc-500">الصافي (بالأصل نفسه)</p>
          <p className={`mt-1 font-mono text-2xl font-semibold ${profitClass(m?.net_profit)}`} dir="ltr">{formatAmount(m?.net_profit)}</p>
        </div>
      </section>

      <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Field label="وقت الرصد (UTC)"><span className="font-mono" dir="ltr">{formatUtc(m?.observed_at)}</span></Field>
        <Field label="رقم البلوك"><span className="font-mono" dir="ltr">{getMetafieldValue(m?.block_number) || '—'}</span></Field>
        <Field label="عمر البيانات"><span className="font-mono" dir="ltr">{formatDataAge(m?.data_age_ms)}</span></Field>
        <Field label="الشبكة">
          {network?.slug ? <Link className="text-emerald-400 hover:underline" href={`/networks/${network.slug}`}>{network.title}</Link> : network?.title || '—'}
        </Field>
        <Field label="أصل البداية"><AddressDisplay address={getMetafieldValue(m?.start_asset_address)} /></Field>
        <Field label="حجم الإدخال"><span className="font-mono" dir="ltr">{formatAmount(m?.input_amount)}</span></Field>
        <Field label="هامش الأمان"><span className="font-mono" dir="ltr">{getMetafieldValue(m?.safety_margin_bps) || '—'} bps</span></Field>
        <Field label="إعادة الفحص في البلوك التالي">{recheckLabel(m?.next_block_recheck)}</Field>
      </dl>

      <section>
        <h2 className="mb-4 text-xl font-bold">المسار</h2>
        <RouteVisualization legs={legs} rawPresent={m?.path !== undefined && m?.path !== ''} />
      </section>

      <section>
        <h2 className="mb-4 text-xl font-bold">تفصيل التكاليف</h2>
        <CostBreakdownTable rows={costs} />
      </section>

      {notes && (
        <section>
          <h2 className="mb-2 text-xl font-bold">ملاحظات</h2>
          <p className="whitespace-pre-line rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 leading-relaxed text-zinc-300">{notes}</p>
        </section>
      )}
    </div>
  )
}