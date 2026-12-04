import Link from 'next/link'
import { getNetworks, getAdapters, getScanResults, getMetafieldValue } from '@/lib/cosmic'
import { CLASSIFICATIONS, statusLabel } from '@/lib/format'
import StatCard from '@/components/StatCard'
import ScanResultCard from '@/components/ScanResultCard'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const [networks, adapters, scans] = await Promise.all([
    getNetworks(),
    getAdapters(),
    getScanResults(),
  ])

  const covered = networks.filter(
    (n) => getMetafieldValue(n.metadata?.coverage_status) === 'Covered'
  ).length
  const verified = adapters.filter(
    (a) => getMetafieldValue(a.metadata?.verification_status) === 'Verified'
  ).length
  const latest = scans.slice(0, 6)

  return (
    <div className="space-y-12">
      <section className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-bl from-zinc-900 via-zinc-950 to-emerald-950/40 p-6 sm:p-10">
        <p className="mb-3 font-mono text-xs uppercase tracking-widest text-emerald-400" dir="ltr">
          read-only · no keys · no signing
        </p>
        <h1 className="text-3xl font-bold leading-tight sm:text-5xl">أنت مهندس DeFi</h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-300 sm:text-lg">
          سجل بحثي صادق وشفاف لماسح مراجحة DEX يعمل للقراءة فقط. نعرض ما هو مغطى وما ليس مغطى،
          ونفرّق بين فرق مرصود ومرشح ومحاكاة ناجحة، ونحسب الصافي بعد كل التكاليف.
        </p>
        <div className="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm leading-relaxed text-amber-200">
          ⚠️ الصافي المعروض ناتج محاكاة وليس ربحاً محققاً قبل التسوية الفعلية على السلسلة. هذه
          الملاحظات ليست نصيحة مالية.
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/scans" className="rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-emerald-400">
            نتائج المسح
          </Link>
          <Link href="/networks" className="rounded-lg border border-zinc-700 px-5 py-2.5 text-sm font-semibold hover:bg-zinc-800">
            التغطية
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        <StatCard label="شبكات مغطاة" value={`${covered} / ${networks.length}`} accent="emerald" />
        <StatCard label="محوّلات موثّقة" value={`${verified} / ${adapters.length}`} accent="sky" />
        <StatCard label="إجمالي نتائج المسح" value={String(scans.length)} accent="zinc" />
      </section>

      <section>
        <h2 className="mb-4 text-xl font-bold">النتائج حسب التصنيف</h2>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {CLASSIFICATIONS.map((c) => {
            const count = scans.filter(
              (s) => getMetafieldValue(s.metadata?.classification) === c
            ).length
            return (
              <Link key={c} href={`/scans?classification=${encodeURIComponent(c)}`} className="block">
                <StatCard label={statusLabel(c)} value={String(count)} accent={c === 'Simulated Success' ? 'emerald' : c === 'Rejected' ? 'rose' : c === 'Candidate' ? 'sky' : 'violet'} />
              </Link>
            )
          })}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">أحدث نتائج المسح</h2>
          <Link href="/scans" className="text-sm text-emerald-400 hover:text-emerald-300">
            عرض الكل ←
          </Link>
        </div>
        {latest.length === 0 ? (
          <p className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 text-zinc-400">
            لا توجد نتائج مسح منشورة حالياً، أو تعذّر الوصول إلى البيانات.
          </p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {latest.map((scan) => (
              <ScanResultCard key={scan.id} scan={scan} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}