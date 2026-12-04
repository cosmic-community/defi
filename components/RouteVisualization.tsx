import AddressDisplay from '@/components/AddressDisplay'
import { formatAmount } from '@/lib/format'
import type { PathLeg } from '@/types'

interface RouteVisualizationProps {
  legs: PathLeg[]
  rawPresent: boolean
}

export default function RouteVisualization({ legs, rawPresent }: RouteVisualizationProps) {
  if (legs.length === 0) {
    return (
      <p className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 text-sm text-zinc-400">
        {rawPresent ? 'تعذّر قراءة بيانات المسار (JSON غير صالح أو ناقص).' : 'لا توجد بيانات مسار لهذه النتيجة.'}
      </p>
    )
  }

  return (
    <ol className="space-y-3">
      {legs.map((leg, i) => (
        <li key={`${leg.pool}-${i}`} className="relative rounded-xl border border-zinc-800 bg-zinc-900/60 p-4">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/15 font-mono text-sm text-emerald-300">
              {i + 1}
            </span>
            <span className="font-semibold">{leg.dex || 'DEX غير محدد'}</span>
            <span className="text-xs text-zinc-500">المجمع:</span>
            <AddressDisplay address={leg.pool} />
          </div>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3" dir="ltr">
            <AddressDisplay address={leg.tokenIn} />
            <span className="text-zinc-500">→</span>
            <AddressDisplay address={leg.tokenOut} />
            <span className="sm:ml-auto font-mono text-sm text-sky-300">
              out: {formatAmount(leg.amountOut)}
            </span>
          </div>
          {i < legs.length - 1 && (
            <p className="mt-2 text-xs text-zinc-500">↓ يُمرَّر الناتج إلى الساق التالية</p>
          )}
        </li>
      ))}
    </ol>
  )
}