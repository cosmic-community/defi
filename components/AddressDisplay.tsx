'use client'

import { useState } from 'react'

interface AddressDisplayProps {
  address: string
  lead?: number
  tail?: number
}

export default function AddressDisplay({ address, lead = 6, tail = 4 }: AddressDisplayProps) {
  const [copied, setCopied] = useState(false)

  if (!address) return <span className="text-zinc-500">—</span>

  const isAddr = /^0x[a-fA-F0-9]{8,}$/.test(address)
  const display =
    isAddr && address.length > lead + tail + 1
      ? `${address.slice(0, lead)}…${address.slice(-tail)}`
      : address

  const copy = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(address)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <span dir="ltr" className="inline-flex max-w-full items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-950 px-2 py-0.5">
      <code title={address} className="truncate font-mono text-xs text-zinc-200">{display}</code>
      {isAddr && (
        <button
          type="button"
          onClick={copy}
          className="shrink-0 text-xs text-zinc-500 hover:text-emerald-400"
          aria-label="نسخ العنوان"
          title="نسخ"
        >
          {copied ? '✓' : '⧉'}
        </button>
      )}
    </span>
  )
}