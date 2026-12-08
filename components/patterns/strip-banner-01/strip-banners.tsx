"use client";

import * as React from "react";
import {
  AlertTriangleIcon,
  ArrowRightIcon,
  InfoIcon,
  ShoppingCartIcon,
  TagIcon,
  TruckIcon,
  XIcon,
} from "@worldstreet/icons";
import { Button } from "@/components/ui/button";
import { CodeButton } from "@/components/ui/code-button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

type StripAction = { label: string; href: string };

function Strip({ className, ...props }: React.ComponentProps<"section">) {
  return (
    <section data-slot="strip-banner" className={cn("@container w-full rounded-card bg-surface-default text-fg", className)} {...props} />
  );
}

type PromoStripProps = {
  title: string;
  tagline: string;
  href: string;
  // a platform id such as "arcade"; leave it out for the house gold
  platform?: string;
  // an icon or your own illustration
  art: React.ReactNode;
};

// points to another WorldStreet product, in that product's own color
function PromoStrip({ title, tagline, href, platform, art }: PromoStripProps) {
  return (
    <a
      data-slot="strip-banner"
      data-platform={platform}
      href={href}
      className="@container relative isolate block w-full overflow-hidden rounded-card bg-brand-solid text-brand-on-solid"
    >
      <span aria-hidden className="absolute top-1/2 -right-16 -z-1 size-80 -translate-y-1/2 rounded-full bg-brand-on-solid/5" />
      <span aria-hidden className="absolute top-1/2 -right-6 -z-1 size-56 -translate-y-1/2 rounded-full bg-brand-on-solid/5" />
      <span aria-hidden className="absolute top-1/2 right-4 -z-1 size-32 -translate-y-1/2 rounded-full bg-brand-on-solid/5" />
      <span className="grid min-h-28 grid-cols-3 items-center gap-stack-sm px-card">
        <span className="col-span-2 flex min-w-0 flex-col items-start">
          <span className="type-heading-2">{title}</span>
          <span className="flex items-center gap-1 type-body-sm">
            {tagline}
            <ArrowRightIcon aria-hidden className="size-icon-sm shrink-0" />
          </span>
        </span>
        <span aria-hidden className="flex justify-center self-stretch [&>svg]:size-28 [&>svg]:translate-y-4 [&>svg]:-rotate-12 [&>*]:self-center">
          {art}
        </span>
      </span>
    </a>
  );
}

type CodeStripProps = { title: string; terms: string; code: string };

// a small standing offer, such as a first order discount
function CodeStrip({ title, terms, code }: CodeStripProps) {
  return (
    <Strip aria-label={title}>
      <div className="flex flex-col items-start gap-stack-sm p-card-sm @lg:flex-row @lg:items-center">
        <TagIcon aria-hidden className="icon-gold size-icon-md shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="type-label">{title}</p>
          <p className="type-caption text-fg-muted">{terms}</p>
        </div>
        <CodeButton code={code} />
      </div>
    </Strip>
  );
}

type NoticeStripProps = {
  message: string;
  action?: StripAction;
  tone?: "info" | "warning";
  onDismiss?: () => void;
};

const NOTICES = {
  info: { icon: InfoIcon, fill: "bg-info-bg-subtle", mark: "text-info-text" },
  warning: { icon: AlertTriangleIcon, fill: "bg-warning-bg-subtle", mark: "text-warning-text" },
};

// news that changes what someone can expect, such as a delivery cutoff or a delay
function NoticeStrip({ message, action, tone = "info", onDismiss }: NoticeStripProps) {
  const [dismissed, setDismissed] = React.useState(false);
  const { icon: Icon, fill, mark } = NOTICES[tone];
  if (dismissed) return null;

  return (
    <Strip aria-label={tone === "warning" ? "Warning" : "Notice"} className={fill}>
      <div className="flex items-center gap-stack-sm py-2 pr-2 pl-card-sm">
        <Icon aria-hidden className={cn("size-icon-sm shrink-0", mark)} />
        <p className="min-w-0 flex-1 type-body-sm">
          {message}{" "}
          {action && (
            <a href={action.href} className="type-label underline underline-offset-4">
              {action.label}
            </a>
          )}
        </p>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Dismiss"
          onClick={() => {
            setDismissed(true);
            onDismiss?.();
          }}
        >
          <XIcon />
        </Button>
      </div>
    </Strip>
  );
}

type DeliveryStripProps = {
  subtotal: number;
  threshold: number;
  action: StripAction;
  currency?: string;
  locale?: string;
};

// how far the basket is from free delivery, in money
function DeliveryStrip({ subtotal, threshold, action, currency = "USD", locale = "en-US" }: DeliveryStripProps) {
  const money = new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: 0 });
  const short = Math.max(threshold - subtotal, 0);
  const text = short ? `Add ${money.format(short)} more for free delivery` : "Your order ships free";

  return (
    <Strip aria-label="Free delivery">
      <div className="flex flex-col gap-stack-sm p-card-sm">
        <div className="flex flex-wrap items-center gap-stack-sm">
          <TruckIcon aria-hidden className="size-icon-md shrink-0" />
          <p className="min-w-0 flex-1 type-label" aria-live="polite">
            {text}
          </p>
          <a href={action.href} className="type-label underline underline-offset-4">
            {action.label}
          </a>
        </div>
        <Progress value={Math.min((subtotal / threshold) * 100, 100)} tone={short ? "brand" : "success"} aria-label={text} />
      </div>
    </Strip>
  );
}

type CartStripProps = {
  count: number;
  total: number;
  images: { src: string; alt: string }[];
  action: StripAction;
  currency?: string;
  locale?: string;
};

// brings someone back to a basket they left, showing what is in it
function CartStrip({ count, total, images, action, currency = "USD", locale = "en-US" }: CartStripProps) {
  const money = new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: 0 });

  return (
    <Strip aria-label="Your cart">
      <div className="flex flex-col items-start gap-stack-sm p-card-sm @lg:flex-row @lg:items-center">
        {images.length > 0 ? (
          <ul className="flex shrink-0 gap-1">
            {images.slice(0, 3).map((image) => (
              <li key={image.src} className="size-control-lg overflow-hidden rounded-sm">
                {/* eslint-disable-next-line @next/next/no-img-element -- ships to apps that may not use next */}
                <img src={image.src} alt={image.alt} loading="lazy" className="size-full object-cover" />
              </li>
            ))}
          </ul>
        ) : (
          <ShoppingCartIcon aria-hidden className="size-icon-md shrink-0" />
        )}
        <div className="min-w-0 flex-1">
          <p className="type-label">
            You left {count} {count === 1 ? "item" : "items"} in your cart
          </p>
          <p className="type-caption text-fg-muted">{money.format(total)} before delivery</p>
        </div>
        <Button asChild variant="inverse">
          <a href={action.href}>{action.label}</a>
        </Button>
      </div>
    </Strip>
  );
}

export {
  PromoStrip,
  CodeStrip,
  NoticeStrip,
  DeliveryStrip,
  CartStrip,
  type StripAction,
  type PromoStripProps,
  type CodeStripProps,
  type NoticeStripProps,
  type DeliveryStripProps,
  type CartStripProps,
};
