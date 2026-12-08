"use client";

import { useState } from "react";
import { CURRENCIES, type CurrencyCode } from "@/components/ui/currency-symbol";
import { CurrencySwitcher } from "@/components/ui/currency-switcher";

const NOTE = "Changes how amounts are shown. Your money is not converted.";

export default function CurrencySwitcherDemo() {
  const [currency, setCurrency] = useState<CurrencyCode>("NGN");

  return (
    <div className="flex h-full flex-col items-center justify-center gap-stack-md p-card">
      <div className="flex items-center gap-stack-sm">
        <CurrencySwitcher value={currency} onValueChange={setCurrency} note={NOTE} />
        <CurrencySwitcher value={currency} onValueChange={setCurrency} note={NOTE} compact />
      </div>
      <p className="type-body-sm text-fg-muted" aria-live="polite">
        Amounts shown in {CURRENCIES[currency].name}
      </p>
    </div>
  );
}
