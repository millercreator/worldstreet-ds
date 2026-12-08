"use client";

import * as React from "react";
import { ChevronLeftIcon, ChevronRightIcon, PauseIcon, PlayIcon } from "@worldstreet/icons";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const REDUCED = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function BannerCarousel({
  children,
  label = "Featured",
  interval = 6000,
  className,
  ...props
}: React.ComponentProps<"section"> & { label?: string; interval?: number }) {
  const slides = React.Children.toArray(children);
  const count = slides.length;
  const [index, setIndex] = React.useState(0);
  const [choice, setChoice] = React.useState<boolean | null>(null);
  const [hovered, setHovered] = React.useState(false);
  const [focused, setFocused] = React.useState(false);
  const reduced = React.useSyncExternalStore(
    subscribe,
    () => window.matchMedia(REDUCED).matches,
    () => true,
  );
  // autoplay starts only for people who have not asked for reduced motion
  const playing = choice ?? !reduced;
  // a slide being read or used stays put
  const running = playing && !hovered && !focused && count > 1;

  React.useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % count), interval);
    return () => clearTimeout(timer);
  }, [running, index, interval, count]);

  const go = (next: number) => setIndex((next + count) % count);

  return (
    <section
      data-slot="banner-carousel"
      aria-roledescription="carousel"
      aria-label={label}
      className={cn("flex w-full flex-col gap-stack-sm", className)}
      {...props}
    >
      <div
        className="grid"
        aria-live={playing ? "off" : "polite"}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setFocused(false)}
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            inert={i !== index}
            // all slides share one cell, so the height never jumps between them
            className={cn(
              "col-start-1 row-start-1 grid min-w-0 transition-opacity duration-considered motion-reduce:transition-none",
              i === index ? "opacity-100" : "opacity-0",
            )}
          >
            {slide}
          </div>
        ))}
      </div>

      {count > 1 && (
        <div className="flex items-center justify-between gap-stack-sm">
          <div className="flex items-center gap-1">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === index || undefined}
                onClick={() => go(i)}
                className="grid h-6 min-w-6 cursor-pointer place-items-center rounded-pill"
              >
                {/* the current dot is longer, so it does not rest on color alone */}
                <span className={cn("block h-2 rounded-pill transition-[width,background-color]", i === index ? "w-6 bg-fg" : "w-2 bg-surface-strong")} />
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1">
            <Button variant="secondary" size="icon-sm" aria-label="Previous slide" onClick={() => go(index - 1)} className="rounded-pill">
              <ChevronLeftIcon />
            </Button>
            <Button variant="secondary" size="icon-sm" aria-label="Next slide" onClick={() => go(index + 1)} className="rounded-pill">
              <ChevronRightIcon />
            </Button>
            <Button
              variant="secondary"
              size="icon-sm"
              aria-label={playing ? "Pause slides" : "Play slides"}
              onClick={() => setChoice(!playing)}
              className="rounded-pill"
            >
              {playing ? <PauseIcon /> : <PlayIcon />}
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}

export { BannerCarousel };
