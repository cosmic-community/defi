import Link from 'next/link'
import type { FilterOption } from '@/types'

interface FilterBarProps {
  label: string
  param: string
  options: FilterOption[]
  current: string
  basePath: string
  params: Record<string, string>
}

export default function FilterBar({ label, param, options, current, basePath, params }: FilterBarProps) {
  const buildHref = (value: string): string => {
    const sp = new URLSearchParams()
    Object.entries(params).forEach(([k, v]) => {
      if (k !== param && v) sp.set(k, v)
    })
    if (value) sp.set(param, value)
    const q = sp.toString()
    return q ? `${basePath}?${q}` : basePath
  }

  const chip = (active: boolean): string =>
    `whitespace-nowrap rounded-full border px-3 py-1 text-xs transition ${
      active
        ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
        : 'border-zinc-700 text-zinc-300 hover:bg-zinc-800'
    }`

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="ml-2 text-xs text-zinc-500">{label}:</span>
      <Link href={buildHref('')} className={chip(!current)}>الكل</Link>
      {options.map((o) => (
        <Link key={o.value} href={buildHref(o.value)} className={chip(current === o.value)}>
          {o.label}
        </Link>
      ))}
    </div>
  )
}