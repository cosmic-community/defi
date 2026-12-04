import Link from 'next/link'

const NAV = [
  { href: '/', label: 'الرئيسية' },
  { href: '/networks', label: 'الشبكات' },
  { href: '/adapters', label: 'المحوّلات' },
  { href: '/scans', label: 'نتائج المسح' },
]

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800 bg-zinc-950/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">⛓️</span>
          <span className="font-bold">أنت مهندس DeFi</span>
          <span className="hidden rounded border border-zinc-700 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400 sm:inline" dir="ltr">
            READ-ONLY
          </span>
        </Link>
        <nav className="flex gap-1 overflow-x-auto text-sm">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="whitespace-nowrap rounded-md px-3 py-1.5 text-zinc-300 hover:bg-zinc-800 hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}