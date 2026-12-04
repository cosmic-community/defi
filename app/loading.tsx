export default function Loading() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center">
      <div className="flex items-center gap-3 text-zinc-400">
        <span className="h-3 w-3 animate-ping rounded-full bg-emerald-400" />
        <span>جارٍ تحميل البيانات…</span>
      </div>
    </div>
  )
}