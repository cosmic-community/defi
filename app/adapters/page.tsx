import { getAdapters, getNetworks, getMetafieldValue } from '@/lib/cosmic'
import { VERIFICATION_STATUSES, firstParam, matchesNetwork, statusLabel } from '@/lib/format'
import FilterBar from '@/components/FilterBar'
import AdapterCard from '@/components/AdapterCard'

export const dynamic = 'force-dynamic'

type SP = Promise<{ [key: string]: string | string[] | undefined }>

export default async function AdaptersPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams
  const networkSlug = firstParam(sp.network)
  const status = firstParam(sp.status)
  const [adapters, networks] = await Promise.all([getAdapters(), getNetworks()])

  const selectedNetwork = networks.find((n) => n.slug === networkSlug)
  const filtered = adapters.filter((a) => {
    if (selectedNetwork && !matchesNetwork(a.metadata?.network, selectedNetwork)) return false
    if (status && getMetafieldValue(a.metadata?.verification_status) !== status) return false
    return true
  })
  const current = { network: networkSlug, status }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold">محوّلات DEX</h1>
        <p className="mt-2 text-zinc-400">
          عناوين المصانع والـ quoters من المصادر الرسمية. غير الموثّق يُستبعد من المسح.
        </p>
      </header>
      <div className="space-y-3 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
        <FilterBar
          label="الشبكة"
          param="network"
          basePath="/adapters"
          current={networkSlug}
          params={current}
          options={networks.map((n) => ({ value: n.slug, label: n.title }))}
        />
        <FilterBar
          label="التحقق"
          param="status"
          basePath="/adapters"
          current={status}
          params={current}
          options={VERIFICATION_STATUSES.map((s) => ({ value: s, label: statusLabel(s) }))}
        />
      </div>
      {filtered.length === 0 ? (
        <p className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 text-zinc-400">لا توجد محوّلات مطابقة للمرشحات.</p>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {filtered.map((a) => (
            <AdapterCard key={a.id} adapter={a} networks={networks} />
          ))}
        </div>
      )}
    </div>
  )
}