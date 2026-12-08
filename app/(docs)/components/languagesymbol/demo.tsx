"use client";

import { LANGUAGES, LanguageSymbol, type LanguageCode } from "@/components/ui/language-symbol";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const codes = Object.keys(LANGUAGES) as LanguageCode[];

export default function LanguageSymbolDemo() {
  return (
    <ScrollArea className="h-full">
      <div className="mx-auto grid max-w-3xl gap-stack-xl px-card py-section">
        <div className="flex flex-wrap items-center justify-between gap-stack-md">
          <div className="flex items-center gap-stack-sm">
            <LanguageSymbol code="ar" size="sm" />
            <LanguageSymbol code="ar" />
            <LanguageSymbol code="ar" size="lg" />
            <LanguageSymbol code="en" region="US" size="lg" />
            <LanguageSymbol code="ar" variant="script" size="lg" />
          </div>
          <Select defaultValue="en">
            <SelectTrigger aria-label="Language">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {codes.map((code) => (
                <SelectItem key={code} value={code}>
                  <span className="flex items-center gap-icon-gap">
                    <LanguageSymbol code={code} size="sm" aria-hidden className="size-5" />
                    <span lang={code}>{LANGUAGES[code].nativeName}</span>
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <ul className="grid gap-stack-md sm:grid-cols-2 lg:grid-cols-3">
          {codes.map((code) => (
            <li key={code} className="flex items-center gap-stack-sm">
              <LanguageSymbol code={code} aria-hidden />
              <span className="flex min-w-0 flex-col">
                <span lang={code} className="type-label text-fg">
                  {LANGUAGES[code].nativeName}
                </span>
                <span className="type-body-sm text-fg-muted">{LANGUAGES[code].name}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </ScrollArea>
  );
}
