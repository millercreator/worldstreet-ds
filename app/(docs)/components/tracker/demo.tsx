"use client"

import { Tracker } from "@/components/ui/tracker"

const STATUS = {
  up: { color: "bg-success-solid", label: "Operational" },
  slow: { color: "bg-warning-solid", label: "Slow" },
  down: { color: "bg-error-solid", label: "Outage" },
}

const days: (keyof typeof STATUS)[] = [
  "up", "up", "up", "up", "slow", "up", "up", "up", "up", "up",
  "up", "up", "down", "up", "up", "up", "up", "slow", "up", "up",
  "up", "up", "up", "up", "up", "up", "slow", "up", "up", "up",
]

const data = days.map((s, i) => ({ color: STATUS[s].color, tooltip: `Day ${i + 1}: ${STATUS[s].label}` }))

export default function Demo() {
  return (
    <div className="flex h-full w-full items-center justify-center p-card">
      <div className="flex w-full max-w-md flex-col gap-stack-sm">
        <p className="type-label text-fg">Card payments, last 30 days</p>
        <Tracker data={data} hoverEffect />
      </div>
    </div>
  )
}
