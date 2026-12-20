"use client"

import { DonutChart } from "@/components/ui/donut-chart"

const data = [
  { asset: "Naira", amount: 4300000 },
  { asset: "Dollar", amount: 2100000 },
  { asset: "Bitcoin", amount: 1500000 },
  { asset: "Gold", amount: 800000 },
]

const naira = (value: number) => `₦${Intl.NumberFormat("en-NG").format(value)}`

export default function Demo() {
  return (
    <div className="flex h-full w-full items-center justify-center p-card">
      <DonutChart
        className="size-64"
        data={data}
        category="asset"
        value="amount"
        colors={["chart-1", "chart-2", "chart-3", "chart-4"]}
        valueFormatter={naira}
      />
    </div>
  )
}
