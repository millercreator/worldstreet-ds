"use client"

import { SparkAreaChart } from "@/components/ui/spark-chart"

const data = [
  { day: "Mon", "USD/NGN": 1520, "EUR/USD": 1.08, "GBP/USD": 1.27 },
  { day: "Tue", "USD/NGN": 1531, "EUR/USD": 1.09, "GBP/USD": 1.26 },
  { day: "Wed", "USD/NGN": 1527, "EUR/USD": 1.07, "GBP/USD": 1.27 },
  { day: "Thu", "USD/NGN": 1544, "EUR/USD": 1.1, "GBP/USD": 1.29 },
  { day: "Fri", "USD/NGN": 1552, "EUR/USD": 1.11, "GBP/USD": 1.3 },
]

const PAIRS = [
  { pair: "USD/NGN", price: "₦1,552", color: "chart-3" },
  { pair: "EUR/USD", price: "$1.11", color: "chart-2" },
  { pair: "GBP/USD", price: "$1.30", color: "chart-4" },
] as const

export default function Demo() {
  return (
    <div className="flex h-full w-full items-center justify-center p-card">
      <ul className="flex w-full max-w-md flex-col gap-stack-md">
        {PAIRS.map(({ pair, price, color }) => (
          <li key={pair} className="flex items-center justify-between gap-stack-md">
            <div className="flex flex-col">
              <span className="type-label text-fg">{pair}</span>
              <span className="type-caption text-fg-muted">{price}</span>
            </div>
            <SparkAreaChart className="h-10 w-28" data={data} index="day" categories={[pair]} colors={[color]} />
          </li>
        ))}
      </ul>
    </div>
  )
}
