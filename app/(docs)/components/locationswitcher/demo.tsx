"use client";

import { useState } from "react";
import { LocationSwitcher, type Location } from "@/components/ui/location-switcher";

// stands in for a platform's own lookup; this demo never reads your location
const fakeDetect = () =>
  new Promise<Location>((resolve) => setTimeout(() => resolve({ country: "NG", area: "Lagos" }), 1200));

const STYLES = [
  ["pill", "Pill: headers and forms"],
  ["bar", "Bar: strips and toolbars"],
  ["icon", "Icon: tight spaces"],
  ["row", "Row: settings and menus"],
] as const;

export default function LocationSwitcherDemo() {
  const [location, setLocation] = useState<Location | null>(null);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-stack-md p-card">
      <ul className="flex w-full max-w-sm flex-col gap-stack-md">
        {STYLES.map(([style, label]) => (
          <li key={style} className="flex flex-col items-start gap-stack-xs">
            <span className="type-caption text-fg-muted">{label}</span>
            <LocationSwitcher trigger={style} value={location} onValueChange={setLocation} onDetect={fakeDetect} prefix="Deliver to" />
          </li>
        ))}
      </ul>
      <p className="type-caption text-fg-muted">Detection here is simulated and always answers Lagos.</p>
    </div>
  );
}
