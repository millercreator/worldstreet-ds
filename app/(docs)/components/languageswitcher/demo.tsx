"use client";

import { useState } from "react";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import type { LanguageCode } from "@/components/ui/language-symbol";

const STYLES = [
  ["pill", "Pill: headers and forms"],
  ["bar", "Bar: strips and toolbars"],
  ["icon", "Icon: tight spaces"],
  ["row", "Row: settings and menus"],
] as const;

export default function LanguageSwitcherDemo() {
  const [language, setLanguage] = useState<LanguageCode>("en");

  return (
    <div className="flex h-full flex-col items-center justify-center gap-stack-md p-card">
      <ul className="flex w-full max-w-sm flex-col gap-stack-md">
        {STYLES.map(([style, label]) => (
          <li key={style} className="flex flex-col items-start gap-stack-xs">
            <span className="type-caption text-fg-muted">{label}</span>
            <LanguageSwitcher trigger={style} value={language} onValueChange={setLanguage} />
          </li>
        ))}
      </ul>
    </div>
  );
}
