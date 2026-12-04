import { getNetworks } from '@/lib/cosmic'
import NetworkCard from '@/components/NetworkCard'

export const dynamic = 'force-dynamic'

export default async function NetworksPage() {
  const networks = await getNetworks()

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold">الشبكات</h1>
        <p className="mt-2 text-zinc-400">
          التغطية الموثقة فقط. لا ندّعي دعم كل الشبكات؛ الحالة توضح ما هو مغطى وما هو مخطط أو غير مغطى.
        </p>
      </header>
      {networks.length === 0 ? (
        <p className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 text-zinc-400">لا توجد شبكات مسجلة.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {networks.map((n) => (
            <NetworkCard key={n.id} network={n} />
          ))}
        </div>
      )}
    </div>
  )
}