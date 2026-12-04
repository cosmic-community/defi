import type { CostRow } from '@/types'

export default function CostBreakdownTable({ rows }: { rows: CostRow[] }) {
  if (rows.length === 0) {
    return (
      <p className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 text-sm text-zinc-400">
        تفصيل التكاليف غير متاح — لا تُعد النتيجة مكتملة بدونه.
      </p>
    )
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-zinc-800">
      <table className="w-full text-sm">
        <thead className="bg-zinc-900 text-zinc-400">
          <tr>
            <th className="px-4 py-2 text-right font-medium">البند</th>
            <th className="px-4 py-2 text-left font-medium">القيمة</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={`${row.label}-${i}`} className="border-t border-zinc-800 bg-zinc-950/40">
              <td className="px-4 py-2">{row.label}</td>
              <td className="break-all px-4 py-2 text-left font-mono text-amber-200" dir="ltr">{row.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="border-t border-zinc-800 bg-zinc-900/60 px-4 py-2 text-xs text-zinc-500">
        رسوم المقايضة وأثر السعر مضمّنة في عروض الأسعار ولا تُخصم مرتين.
      </p>
    </div>
  )
}