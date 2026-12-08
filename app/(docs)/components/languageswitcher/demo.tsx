"use client";

import { useState } from "react";
import { LANGUAGES, type LanguageCode } from "@/components/ui/language-symbol";
import { LanguageSwitcher } from "@/components/ui/language-switcher";

export default function LanguageSwitcherDemo() {
  const [language, setLanguage] = useState<LanguageCode>("en");

  return (
    <div className="flex h-full flex-col items-center justify-center gap-stack-md p-card">
      <div className="flex items-center gap-stack-sm">
        <LanguageSwitcher value={language} onValueChange={setLanguage} />
        <LanguageSwitcher value={language} onValueChange={setLanguage} compact />
      </div>
      <p className="type-body-sm text-fg-muted" aria-live="polite">
        Selected: {LANGUAGES[language].name}
      </p>
    </div>
  );
}
