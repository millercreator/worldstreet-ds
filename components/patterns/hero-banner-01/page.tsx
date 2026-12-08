"use client";

import { useState } from "react";
import { BannerCarousel } from "@/components/patterns/hero-banner-01/banner-carousel";
import { DealBanner, PromoCards, ShowcaseBanner } from "@/components/patterns/hero-banner-01/bold-banners";
import { CARDS, DEAL, MEMBER, SALE, SHOWCASE, SPLIT } from "@/components/patterns/hero-banner-01/hero-banner-01-data";
import { CountdownBanner, PhotoBanner, SplitBanner } from "@/components/patterns/hero-banner-01/hero-banners";

export default function Page() {
  // a sale that ends two days after the page opens
  const [endsAt] = useState(() => new Date(Date.now() + 2 * 86400_000).toISOString());

  return (
    <main className="mx-auto flex max-w-page flex-col gap-section p-card">
      <BannerCarousel>
        <ShowcaseBanner {...SHOWCASE} />
        <DealBanner {...DEAL} />
        <PhotoBanner {...MEMBER} />
      </BannerCarousel>
      <PromoCards {...CARDS} />
      <CountdownBanner {...SALE} tone="red" endsAt={endsAt} />
      <SplitBanner {...SPLIT} />
    </main>
  );
}
