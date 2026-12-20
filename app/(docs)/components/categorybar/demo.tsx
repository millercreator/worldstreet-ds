"use client"

import { CategoryBar } from "@/components/ui/category-bar"

export default function Demo() {
  return (
    <div className="flex h-full w-full items-center justify-center p-card">
      <div className="flex w-full max-w-md flex-col gap-stack-sm">
        <p className="type-label text-fg">Credit score: 742</p>
        <CategoryBar
          values={[580, 120, 100, 100]}
          colors={["chart-6", "chart-5", "chart-2", "chart-3"]}
          marker={{ value: 742, tooltip: "742, Good" }}
        />
      </div>
    </div>
  )
}
