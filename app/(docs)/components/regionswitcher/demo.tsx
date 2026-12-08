"use client";

import { useState } from "react";
import { CurrencySwitcher } from "@/components/ui/currency-switcher";
import type { CurrencyCode } from "@/components/ui/currency-symbol";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import type { LanguageCode } from "@/components/ui/language-symbol";
import { LocationSwitcher, type Location } from "@/components/ui/location-switcher";
import { RegionSwitcher } from "@/components/ui/region-switcher";

export default function RegionSwitcherDemo() {
  const [location, setLocation] = useState<Location | null>({ country: "NG", area: "Lagos" });
  const [language, setLanguage] = useState<LanguageCode>("en");
  const [currency, setCurrency] = useState<CurrencyCode>("NGN");
  const region = {
    location,
    onLocationChange: setLocation,
    language,
    onLanguageChange: setLanguage,
    currency,
    onCurrencyChange: setCurrency,
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-stack-xl p-card">
      <div className="flex flex-col items-center gap-stack-sm">
        <span className="type-caption text-fg-muted">One button for all three</span>
        <div className="flex items-center gap-stack-sm">
          <RegionSwitcher {...region} />
          <RegionSwitcher {...region} trigger="icon" />
        </div>
      </div>

      <div className="flex w-full max-w-lg flex-col items-center gap-stack-sm">
        <span className="type-caption text-fg-muted">Side by side in a strip</span>
        <div className="flex w-full flex-wrap items-center justify-end gap-stack-xs rounded-md bg-surface-default px-2 py-1">
          <LocationSwitcher trigger="bar" value={location} onValueChange={setLocation} />
          <LanguageSwitcher trigger="bar" value={language} onValueChange={setLanguage} />
          <CurrencySwitcher trigger="bar" value={currency} onValueChange={setCurrency} />
        </div>
      </div>
    </div>
  );
}
