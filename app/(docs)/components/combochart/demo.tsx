"use client"

import { ComboChart } from "@/components/ui/combo-chart"

const data = [
  { month: "Jan", Deposits: 2890, Withdrawals: 2338 },
  { month: "Feb", Deposits: 2756, Withdrawals: 2103 },
  { month: "Mar", Deposits: 3322, Withdrawals: 2194 },
  { month: "Apr", Deposits: 3470, Withdrawals: 2108 },
  { month: "May", Deposits: 3475, Withdrawals: 1812 },
  { month: "Jun", Deposits: 3129, Withdrawals: 1726 },
]

const naira = (value: number) => `₦${Intl.NumberFormat("en-NG").format(value)}`

export default function Demo() {
  return (
    <div className="flex h-full w-full items-center justify-center p-card">
      <ComboChart
        className="h-72 w-full max-w-3xl"
        data={data}
        index="month"
        barSeries={{ categories: ["Deposits"], colors: ["chart-2"], valueFormatter: naira, yAxisWidth: 72 }}
        lineSeries={{ categories: ["Withdrawals"], colors: ["chart-5"], showYAxis: false }}
      />
    </div>
  )
}
