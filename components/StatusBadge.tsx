import { statusLabel } from '@/lib/format'

const GREEN = 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
const AMBER = 'bg-amber-500/15 text-amber-300 border-amber-500/30'
const ROSE = 'bg-rose-500/15 text-rose-300 border-rose-500/30'
const SKY = 'bg-sky-500/15 text-sky-300 border-sky-500/30'
const VIOLET = 'bg-violet-500/15 text-violet-300 border-violet-500/30'
const ZINC = 'bg-zinc-500/15 text-zinc-300 border-zinc-500/30'

const COLORS: Record<string, string> = {
  Covered: GREEN,
  Verified: GREEN,
  'Simulated Success': GREEN,
  Passed: GREEN,
  Success: GREEN,
  Planned: AMBER,
  Pending: AMBER,
  Candidate: SKY,
  'Observed Spread': VIOLET,
  'Not Covered': ZINC,
  Unverified: ROSE,
  Rejected: ROSE,
  Failed: ROSE,
  Reverted: ROSE,
}

interface StatusBadgeProps {
  value: string
  prefix?: string
}

export default function StatusBadge({ value, prefix = '' }: StatusBadgeProps) {
  if (!value) return null
  const color = COLORS[value] ?? ZINC
  return (
    <span title={value} className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${color}`}>
      {prefix}
      {statusLabel(value)}
    </span>
  )
}