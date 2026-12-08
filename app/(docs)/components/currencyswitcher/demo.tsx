"use client";

import { useState } from "react";
import { CurrencySwitcher } from "@/components/ui/currency-switcher";
import type { CurrencyCode } from "@/components/ui/currency-symbol";

const STYLES = [
  ["pill", "Pill: headers and forms"],
  ["bar", "Bar: strips and toolbars"],
  ["icon", "Icon: tight spaces"],
  ["row", "Row: settings and menus"],
] as const;

export default function CurrencySwitcherDemo() {
  const [currency, setCurrency] = useState<CurrencyCode>("NGN");

  return (
    <div className="flex h-full flex-col items-center justify-center gap-stack-md p-card">
      <ul className="flex w-full max-w-sm flex-col gap-stack-md">
        {STYLES.map(([style, label]) => (
          <li key={style} className="flex flex-col items-start gap-stack-xs">
            <span className="type-caption text-fg-muted">{label}</span>
            <CurrencySwitcher trigger={style} value={currency} onValueChange={setCurrency} note="Changes how amounts are shown. Your money is not converted." />
          </li>
        ))}
      </ul>
    </div>
  );
}
