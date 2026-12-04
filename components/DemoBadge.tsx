export default function DemoBadge({ large = false }: { large?: boolean }) {
  return (
    <span
      dir="ltr"
      title="بيانات توضيحية — ليست نتيجة مسح حقيقية"
      className={`inline-flex items-center rounded-md border border-fuchsia-400/60 bg-fuchsia-500/20 font-mono font-bold tracking-widest text-fuchsia-200 ${
        large ? 'px-3 py-1 text-sm' : 'px-2 py-0.5 text-[10px]'
      }`}
    >
      DEMO
    </span>
  )
}