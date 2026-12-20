"use client"
import { useState, useSyncExternalStore, type ReactNode } from "react"
import { motion } from "motion/react"

const query = "(prefers-reduced-motion: reduce)"
function subscribe(notify: () => void) {
  const media = window.matchMedia?.(query)
  media?.addEventListener("change", notify)
  return () => media?.removeEventListener("change", notify)
}
const snapshot = () => window.matchMedia?.(query).matches ?? true
const serverSnapshot = () => true

export function Disclosure({
  label,
  children,
  onChange,
}: {
  label: string
  children: ReactNode
  onChange?: (open: boolean) => void
}) {
  return (
    <details onToggle={(event) => onChange?.(event.currentTarget.open)}>
      <summary>{label}</summary>
      {children}
    </details>
  )
}

export function SaveButton({ label = "Bookmark" }: { label?: string }) {
  const [saved, setSaved] = useState(false)
  const reduce = useSyncExternalStore(subscribe, snapshot, serverSnapshot)
  return (
    <motion.button
      type="button"
      aria-pressed={saved}
      data-motion={reduce ? "reduced" : "full"}
      whileTap={{ scale: reduce ? 1 : 0.94 }}
      onClick={() => setSaved(!saved)}
    >
      <span aria-hidden="true">{saved ? "★" : "☆"}</span> {label}
    </motion.button>
  )
}
