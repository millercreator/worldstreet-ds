"use client"

import { BarList } from "@/components/ui/bar-list"

const data = [
  { name: "Food and drink", value: 184000 },
  { name: "Transport", value: 96000 },
  { name: "Airtime and data", value: 54000 },
  { name: "Utilities", value: 41000 },
  { name: "Subscriptions", value: 18500 },
]

export default function Demo() {
  return (
    <div className="flex h-full w-full items-center justify-center p-card">
      <BarList className="w-full max-w-md" data={data} valueFormatter={(v) => `₦${Intl.NumberFormat("en-NG").format(v)}`} />
    </div>
  )
}
