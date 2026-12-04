type Accent = 'emerald' | 'sky' | 'violet' | 'rose' | 'zinc'

const ACCENTS: Record<Accent, string> = {
  emerald: 'text-emerald-400',
  sky: 'text-sky-400',
  violet: 'text-violet-400',
  rose: 'text-rose-400',
  zinc: 'text-zinc-100',
}

interface StatCardProps {
  label: string
  value: string
  accent?: Accent
}

export default function StatCard({ label, value, accent = 'zinc' }: StatCardProps) {
  return (
    <div className="h-full rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 transition hover:border-zinc-700">
      <p className="text-xs text-zinc-500">{label}</p>
      <p className={`mt-2 font-mono text-3xl font-semibold ${ACCENTS[accent]}`} dir="ltr">{value}</p>
    </div>
  )
}