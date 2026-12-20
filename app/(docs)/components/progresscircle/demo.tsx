"use client"

import { ProgressCircle } from "@/components/ui/progress-circle"

export default function Demo() {
  return (
    <div className="flex h-full w-full items-center justify-center gap-stack-lg p-card">
      <ProgressCircle value={72}>
        <span className="type-label text-fg">72%</span>
      </ProgressCircle>
      <ProgressCircle value={45} variant="warning" radius={40}>
        <span className="type-label text-fg">45%</span>
      </ProgressCircle>
      <ProgressCircle value={90} variant="success" radius={48} strokeWidth={8}>
        <span className="type-label text-fg">90%</span>
      </ProgressCircle>
    </div>
  )
}
