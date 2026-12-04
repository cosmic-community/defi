import { getScanResults, getNetworks, getMetafieldValue } from '@/lib/cosmic'
import { CLASSIFICATIONS, firstParam, matchesNetwork, statusLabel } from '@/lib/format'
import FilterBar from '@/components/FilterBar'
import ScanResultCard from '@/components/ScanResultCard'

export const dynamic = 'force-dynamic'

type SP = Promise<{ [key: string]: string | string[] | undefined }>

export default async function ScansPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams
  const classification = firstParam(sp.classification)
  const networkSlug = firstParam(sp.network)
  const [scans, networks] = await Promise.all([getScanResults(), getNetworks()])

  const selectedNetwork = networks.find((n) => n.slug === networkSlug)
  const filtered = scans.filter((s) => {
    if (classification && getMetafieldValue(s.metadata?.classification) !== classification) return false
    if (selectedNetwork && !matchesNetwork(s.metadata?.network, selectedNetwork)) return false
    return true
  })
  const current = { classification, network: networkSlug }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold">نتائج المسح</h1>
        <p className="mt-2 text-zinc-400">
          «فرق مرصود» ليس فرصة. «مرشح» لم يُحاكَ بعد. «محاكاة ناجحة» تعني صافياً موجباً في المحاكاة فقط — ليس ربحاً محققاً.
        </p>
      </header>
      <div className="space-y-3 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
        <FilterBar
          label="التصنيف"
          param="classification"
          basePath="/scans"
          current={classification}
          params={current}
          options={CLASSIFICATIONS.map((c) => ({ value: c, label: statusLabel(c) }))}
        />
        <FilterBar
          label="الشبكة"
          param="network"
          basePath="/scans"
          current={networkSlug}
          params={current}
          options={networks.map((n) => ({ value: n.slug, label: n.title }))}
        />
      </div>
      {filtered.length === 0 ? (
        <p className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 text-zinc-400">
          لا توجد نتيجة مؤهلة مطابقة لهذه المرشحات.
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((s) => (
            <ScanResultCard key={s.id} scan={s} networks={networks} />
          ))}
        </div>
      )}
    </div>
  )
}