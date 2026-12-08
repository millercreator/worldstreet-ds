import { CURRENCIES, CurrencySymbol, type CurrencyCode } from "@/components/ui/currency-symbol";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function CurrencySymbolDemo() {
  return (
    <ScrollArea className="h-full">
      <div className="mx-auto grid max-w-3xl gap-stack-xl px-card py-section">
        <div className="flex flex-wrap items-center gap-stack-sm">
          <CurrencySymbol code="NGN" size="sm" />
          <CurrencySymbol code="NGN" />
          <CurrencySymbol code="NGN" size="lg" />
          <CurrencySymbol code="NGN" variant="sign" size="lg" />
          <CurrencySymbol code="BTC" size="lg" />
          <CurrencySymbol code="BTC" variant="sign" size="lg" />
        </div>

        <ul className="grid gap-stack-md sm:grid-cols-2 lg:grid-cols-3">
          {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
            <li key={code} className="flex items-center gap-stack-sm">
              <CurrencySymbol code={code} aria-hidden />
              <span className="flex min-w-0 flex-col">
                <span className="type-label text-fg">
                  {code} · {CURRENCIES[code].symbol}
                </span>
                <span className="truncate type-body-sm text-fg-muted">{CURRENCIES[code].name}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </ScrollArea>
  );
}
