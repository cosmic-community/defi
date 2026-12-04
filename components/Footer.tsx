export default function Footer() {
  return (
    <footer className="mt-16 border-t border-zinc-800 bg-zinc-950">
      <div className="mx-auto max-w-7xl space-y-4 px-4 py-8 text-sm sm:px-6 lg:px-8">
        <div className="rounded-xl border border-rose-500/30 bg-rose-500/5 p-4 leading-relaxed text-rose-200">
          <strong className="block mb-1">⚠️ إخلاء مسؤولية المخاطر</strong>
          هذا سجل بحثي للقراءة فقط وليس نصيحة مالية أو استثمارية. الصافي المعروض ناتج محاكاة ولا يُعد
          ربحاً محققاً قبل التسوية الفعلية. الأسعار والغاز وظروف البلوك التالي ومخاطر MEV قد تحوّل الصافي
          الموجب إلى سالب، والمعاملات المرتدة قد تكلّف غازاً. العناصر الموسومة DEMO بيانات توضيحية.
        </div>
        <p className="text-zinc-500">
          لا مفاتيح خاصة، لا توقيع، لا إرسال معاملات. © {new Date().getFullYear()} أنت مهندس DeFi.
        </p>
      </div>
    </footer>
  )
}