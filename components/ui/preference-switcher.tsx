"use client";

import * as React from "react";
import { CheckIcon } from "@worldstreet/icons";
import { Popover as PopoverPrimitive } from "radix-ui";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SearchInput } from "@/components/ui/search-input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useIsMobile } from "@/lib/use-media-query";
import { cn } from "@/lib/utils";

type PreferenceOption = {
  value: string;
  label: string;
  description: string;
  mark: React.ReactNode;
  keywords?: string;
  lang?: string;
};

type PreferenceSwitcherProps = Omit<React.ComponentProps<typeof Button>, "value" | "defaultValue" | "children"> & {
  title: string;
  searchLabel: string;
  options: PreferenceOption[];
  value: string;
  onSelect: (value: string) => void;
  triggerText: string;
  note?: React.ReactNode;
  compact?: boolean;
  align?: "start" | "center" | "end";
  experience?: "app" | "website";
};

const plain = (text: string) => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

function PreferenceSwitcher({
  title,
  searchLabel,
  options,
  value,
  onSelect,
  triggerText,
  note,
  compact = false,
  align = "end",
  experience = "app",
  className,
  ...props
}: PreferenceSwitcherProps) {
  const isMobile = useIsMobile();
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const rootRef = React.useRef<HTMLDivElement>(null);
  const selected = options.find((option) => option.value === value);
  const matches = options.filter((o) =>
    plain(`${o.value} ${o.label} ${o.description} ${o.keywords ?? ""}`).includes(plain(query.trim())),
  );

  const changeOpen = (next: boolean) => {
    setOpen(next);
    if (!next) setQuery("");
  };

  const choose = (next: string) => {
    changeOpen(false);
    if (next !== value) onSelect(next);
  };

  const rows = () => Array.from(rootRef.current?.querySelectorAll<HTMLButtonElement>("[data-option]") ?? []);

  const onKeyDown = (event: React.KeyboardEvent) => {
    const items = rows();
    const index = items.indexOf(document.activeElement as HTMLButtonElement);
    const inSearch = event.target instanceof HTMLInputElement;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      items[Math.min(index + 1, items.length - 1)]?.focus();
    } else if (event.key === "ArrowUp" && !inSearch) {
      event.preventDefault();
      if (index > 0) items[index - 1].focus();
      else rootRef.current?.querySelector("input")?.focus();
    } else if (event.key === "Enter" && inSearch && query.trim() && matches[0]) {
      event.preventDefault();
      choose(matches[0].value);
    }
  };

  const trigger = (
    <Button
      data-slot="preference-switcher"
      variant="secondary"
      aria-label={`${title}: ${selected?.label ?? value}`}
      // a round mark sits 4px inside its end of the pill
      className={cn("rounded-pill pr-4 pl-1", compact && "pr-1", className)}
      {...props}
    >
      {selected?.mark}
      {!compact && <span lang={selected?.lang}>{triggerText}</span>}
    </Button>
  );

  const body = (
    <div ref={rootRef} onKeyDown={onKeyDown} className="flex min-h-0 flex-col gap-stack-xs">
      <div className="px-2 pt-2">
        <SearchInput
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label={searchLabel}
          placeholder={searchLabel}
          autoComplete="off"
        />
      </div>
      <ScrollArea className="flex-1" viewportClassName="max-h-80 px-2 pb-2">
        <ul aria-label={title} className="flex flex-col gap-1">
          {matches.map((option) => {
            const current = option.value === value;
            return (
              <li key={option.value}>
                <button
                  type="button"
                  data-option
                  aria-current={current || undefined}
                  onClick={() => choose(option.value)}
                  className={cn(
                    "flex h-control-lg w-full cursor-pointer items-center gap-stack-sm rounded-md px-2 text-left transition-colors",
                    current ? "bg-brand-bg-subtle" : "hover:bg-surface-strong",
                  )}
                >
                  {option.mark}
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span lang={option.lang} className="truncate type-label text-fg">
                      {option.label}
                    </span>
                    <span className="truncate type-caption text-fg-muted">{option.description}</span>
                  </span>
                  {current && <CheckIcon aria-hidden className="size-glyph-sm shrink-0 text-fg" />}
                </button>
              </li>
            );
          })}
        </ul>
        {matches.length === 0 && (
          <p role="status" className="px-2 py-stack-md text-center type-body-sm text-fg-muted">
            Nothing matches &ldquo;{query.trim()}&rdquo;
          </p>
        )}
      </ScrollArea>
      {note && <p className="px-4 pb-3 type-caption text-fg-muted">{note}</p>}
    </div>
  );

  if (isMobile && experience === "app") {
    return (
      <Sheet open={open} onOpenChange={changeOpen}>
        <SheetTrigger asChild>{trigger}</SheetTrigger>
        <SheetContent
          side="bottom"
          aria-describedby={undefined}
          className="max-h-[85svh]"
          // focusing the search field would raise the keyboard over the list
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            const items = rows();
            (items.find((item) => item.hasAttribute("aria-current")) ?? items[0])?.focus();
          }}
        >
          <SheetHeader>
            <SheetTitle>{title}</SheetTitle>
          </SheetHeader>
          <div className="flex min-h-0 flex-col pb-[env(safe-area-inset-bottom)]">{body}</div>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <PopoverPrimitive.Root open={open} onOpenChange={changeOpen}>
      <PopoverPrimitive.Trigger asChild>{trigger}</PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          data-slot="preference-switcher-content"
          aria-label={title}
          align={align}
          sideOffset={8}
          collisionPadding={8}
          className="z-popover flex max-h-(--radix-popover-content-available-height) w-72 max-w-(--radix-popover-content-available-width) origin-(--radix-popover-content-transform-origin) flex-col rounded-panel liquid-glass text-fg transition-[opacity,scale] duration-fast ease-standard starting:scale-95 starting:opacity-0 motion-reduce:transition-none"
        >
          {body}
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}

export { PreferenceSwitcher, type PreferenceOption, type PreferenceSwitcherProps };
