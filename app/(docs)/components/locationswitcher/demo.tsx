"use client";

import { useState } from "react";
import { LocationSwitcher, type Location } from "@/components/ui/location-switcher";
import { LOCATIONS } from "@/components/ui/locations";

// stands in for a platform's own lookup; this demo never reads your location
const fakeDetect = () =>
  new Promise<Location>((resolve) => setTimeout(() => resolve({ country: "NG", area: "Lagos" }), 1200));

export default function LocationSwitcherDemo() {
  const [location, setLocation] = useState<Location | null>(null);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-stack-xl p-card">
      <div className="flex flex-col items-center gap-stack-sm">
        <LocationSwitcher
          value={location}
          onValueChange={setLocation}
          onDetect={fakeDetect}
          label="Delivery location"
          prefix="Deliver to"
        />
        <p className="type-caption text-fg-muted">Detection here is simulated and always answers Lagos.</p>
      </div>

      <div className="flex flex-col items-center gap-stack-sm">
        <span className="type-label text-fg">One country only</span>
        <LocationSwitcher locations={LOCATIONS.filter((place) => place.code === "GH")} />
      </div>
    </div>
  );
}
