import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex min-h-[40vh] flex-col items-center justify-center gap-4 text-center">
      <p className="font-mono text-5xl text-zinc-600" dir="ltr">404</p>
      <h1 className="text-2xl font-bold">لم يتم العثور على الصفحة</h1>
      <p className="text-zinc-400">العنصر غير موجود أو تعذّر الوصول إليه. لا نعرض بيانات مختلقة.</p>
      <Link href="/" className="rounded-lg bg-emerald-500 px-5 py-2 text-sm font-semibold text-zinc-950 hover:bg-emerald-400">
        العودة للرئيسية
      </Link>
    </div>
  )
}