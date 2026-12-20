"use client"

import { ProgressBar } from "@/components/ui/progress-bar"

export default function Demo() {
  return (
    <div className="flex h-full w-full items-center justify-center p-card">
      <div className="flex w-full max-w-md flex-col gap-stack-md">
        <ProgressBar value={72} label="72%" showAnimation />
        <ProgressBar value={45} variant="warning" label="45%" showAnimation />
        <ProgressBar value={90} variant="success" label="90%" showAnimation />
        <ProgressBar value={20} variant="error" label="20%" showAnimation />
        <ProgressBar value={60} variant="neutral" label="60%" showAnimation />
      </div>
    </div>
  )
}
