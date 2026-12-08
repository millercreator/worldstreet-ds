"use client";

import * as sample from "@/components/patterns/strip-banner-01/strip-banner-01-data";
import {
  CartStrip,
  CodeStrip,
  DeliveryStrip,
  NoticeStrip,
  PromoStrip,
} from "@/components/patterns/strip-banner-01/strip-banners";
import { ScrollArea } from "@/components/ui/scroll-area";
import { localizeAssets } from "@/lib/demo-assets";

const CART = localizeAssets(sample.CART);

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

export default function StripBannerDemo() {
  return (
    <ScrollArea className="h-full">
      <div className="mx-auto flex max-w-3xl flex-col gap-stack-xl px-card pt-section pb-card">
        <Show name="Cross-promotion" purpose="Points to another WorldStreet product in its own color.">
          {sample.PROMOS.map((promo) => (
            <PromoStrip key={promo.title} {...promo} />
          ))}
        </Show>
        <Show name="Offer code" purpose="A small standing discount.">
          <CodeStrip {...sample.CODE} />
        </Show>
        <Show name="Notice" purpose="News that changes what to expect. It can be dismissed.">
          <NoticeStrip {...sample.NOTICE} />
          <NoticeStrip tone="warning" message="Deliveries to some areas are running a day late." />
        </Show>
        <Show name="Free delivery progress" purpose="How much more earns free delivery.">
          <DeliveryStrip {...sample.DELIVERY} />
          <DeliveryStrip {...sample.DELIVERY} subtotal={31000} />
        </Show>
        <Show name="Left in cart" purpose="Brings someone back to their basket.">
          <CartStrip {...CART} />
        </Show>
      </div>
    </ScrollArea>
  );
}
