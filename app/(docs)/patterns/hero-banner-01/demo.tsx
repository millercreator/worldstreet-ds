"use client";

import { useState } from "react";
import { BannerCarousel } from "@/components/patterns/hero-banner-01/banner-carousel";
import * as sample from "@/components/patterns/hero-banner-01/hero-banner-01-data";
import {
  CategoryBanner,
  CollectionBanner,
  CountdownBanner,
  OfferBanner,
  PhotoBanner,
  SellerBanner,
  SpotlightBanner,
  SplitBanner,
} from "@/components/patterns/hero-banner-01/hero-banners";
import {
  CampaignBanner,
  DealBanner,
  EventBanner,
  PriceBanner,
  ProductGridBanner,
  PromoCards,
  ShowcaseBanner,
} from "@/components/patterns/hero-banner-01/bold-banners";
import { ScrollArea } from "@/components/ui/scroll-area";
import { localizeAssets } from "@/lib/demo-assets";

const OFFER = localizeAssets(sample.OFFER);
const MEMBER = localizeAssets(sample.MEMBER);
const APP = localizeAssets(sample.APP);
const COLLECTION = localizeAssets(sample.COLLECTION);
const SPOTLIGHT = localizeAssets(sample.SPOTLIGHT);
const CATEGORIES = localizeAssets(sample.CATEGORIES);
const SPLIT = localizeAssets(sample.SPLIT);
const DEAL = localizeAssets(sample.DEAL);
const PAY_LATER = localizeAssets(sample.PAY_LATER);
const EVENT = localizeAssets(sample.EVENT);
const PRICE = localizeAssets(sample.PRICE);
const SHOWCASE = localizeAssets(sample.SHOWCASE);
const CAMPAIGN = localizeAssets(sample.CAMPAIGN);
const BESTSELLERS = localizeAssets(sample.BESTSELLERS);
const CARDS = localizeAssets(sample.CARDS);
// the benefit icons are elements, which the asset rewrite must leave alone
const SELLER = { ...sample.SELLER, image: localizeAssets(sample.SELLER.image) };

function Show({ name, purpose, children }: { name: string; purpose: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-stack-sm">
      <div>
        <h3 className="type-label text-fg">{name}</h3>
        <p className="type-body-sm text-fg-muted">{purpose}</p>
      </div>
      {children}
    </div>
  );
}

export default function HeroBannerDemo() {
  const [endsAt] = useState(() => new Date(Date.now() + 2 * 86400_000 + 5 * 3600_000).toISOString());

  return (
    <ScrollArea className="h-full">
      <div className="mx-auto flex max-w-6xl flex-col gap-stack-xl px-card pt-section pb-card">
        <Show name="Carousel" purpose="Rotates a few campaigns. It stops on hover, on focus and for reduced motion.">
          <BannerCarousel>
            <ShowcaseBanner {...SHOWCASE} />
            <DealBanner {...DEAL} />
            <PhotoBanner {...MEMBER} />
          </BannerCarousel>
        </Show>
        <Show name="Big deal" purpose="The number is the message: a discount depth or a payment plan.">
          <DealBanner {...DEAL} />
          <DealBanner {...PAY_LATER} />
        </Show>
        <Show name="Sale day" purpose="A named date people should remember.">
          <EventBanner {...EVENT} />
        </Show>
        <Show name="Price leader" purpose="A price good enough to lead with.">
          <PriceBanner {...PRICE} />
        </Show>
        <Show name="Showcase" purpose="A department or brand week.">
          <ShowcaseBanner {...SHOWCASE} />
        </Show>
        <Show name="Campaign" purpose="An offer or service with a face.">
          <CampaignBanner {...CAMPAIGN} />
        </Show>
        <Show name="Code across products" purpose="One discount code over several items.">
          <ProductGridBanner {...BESTSELLERS} />
        </Show>
        <Show name="Promo cards" purpose="Small extras side by side: cashback, draws, trade-ins.">
          <PromoCards {...CARDS} />
        </Show>
        <Show name="Offer with code" purpose="A discount someone claims with a code, with its limits in view.">
          <OfferBanner {...OFFER} />
        </Show>
        <Show name="Photo" purpose="One big moment, such as joining or a new season.">
          <PhotoBanner {...APP} />
        </Show>
        <Show name="Collection" purpose="A curated set to browse.">
          <CollectionBanner {...COLLECTION} />
        </Show>
        <Show name="Countdown sale" purpose="A sale with a real end, and what to do after it.">
          <CountdownBanner {...sample.SALE} endsAt={endsAt} />
          <CountdownBanner {...sample.SALE} tone="red" endsAt={endsAt} />
        </Show>
        <Show name="Product spotlight" purpose="One product that can be bought from the banner.">
          <SpotlightBanner {...SPOTLIGHT} onAddToCart={() => new Promise<void>((done) => setTimeout(done, 800))} />
        </Show>
        <Show name="Shop by category" purpose="Helps people choose where to go.">
          <CategoryBanner {...CATEGORIES} />
        </Show>
        <Show name="Become a seller" purpose="Answers why sell here before asking.">
          <SellerBanner {...SELLER} />
        </Show>
        <Show name="Lead and second campaign" purpose="One leads and one supports, with nothing hidden behind a slide.">
          <SplitBanner {...SPLIT} />
        </Show>
      </div>
    </ScrollArea>
  );
}
