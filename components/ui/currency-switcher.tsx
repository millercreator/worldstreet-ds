"use client";

import * as React from "react";
import { CURRENCIES, CurrencySymbol, type CurrencyCode } from "@/components/ui/currency-symbol";
import { PreferenceSwitcher, type PreferenceSwitcherProps } from "@/components/ui/preference-switcher";

type CurrencySwitcherProps = Pick<
  PreferenceSwitcherProps,
  "note" | "compact" | "align" | "experience" | "disabled" | "className"
> & {
  value?: CurrencyCode;
  defaultValue?: CurrencyCode;
  onValueChange?: (code: CurrencyCode) => void;
  currencies?: CurrencyCode[];
};

function CurrencySwitcher({
  value,
  defaultValue = "NGN",
  onValueChange,
  currencies = Object.keys(CURRENCIES) as CurrencyCode[],
  ...props
}: CurrencySwitcherProps) {
  const [own, setOwn] = React.useState(defaultValue);
  const current = value ?? own;

  return (
    <PreferenceSwitcher
      title="Currency"
      searchLabel="Search currencies"
      value={current}
      triggerText={current}
      options={currencies.map((code) => ({
        value: code,
        label: code,
        description: `${CURRENCIES[code].name} · ${CURRENCIES[code].symbol}`,
        mark: <CurrencySymbol code={code} size="sm" aria-hidden />,
      }))}
      onSelect={(next) => {
        if (next === current) return;
        setOwn(next as CurrencyCode);
        onValueChange?.(next as CurrencyCode);
      }}
      {...props}
    />
  );
}

export { CurrencySwitcher, type CurrencySwitcherProps };
