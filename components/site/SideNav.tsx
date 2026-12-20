"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AppWindowIcon,
  BellIcon,
  CompassIcon,
  FlaskIcon,
  GlobeIcon,
  LayoutGridIcon,
  LineChartIcon,
  MoreHorizontalIcon,
  MousePointerClickIcon,
  TableIcon,
  TextInputIcon,
  type WorldStreetIcon,
} from "@worldstreet/icons";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { SECTION_GROUPS, sectionFor, thinScrollbar } from "@/lib/navigation";
import { cn } from "@/lib/utils";

const GROUP_ICONS: Record<string, WorldStreetIcon> = {
  Actions: MousePointerClickIcon,
  Forms: TextInputIcon,
  "Data display": TableIcon,
  Layout: LayoutGridIcon,
  Navigation: CompassIcon,
  Overlays: AppWindowIcon,
  Feedback: BellIcon,
  Charts: LineChartIcon,
  Platform: GlobeIcon,
  Other: MoreHorizontalIcon,
  Labs: FlaskIcon,
};

export default function SideNav({ className }: { className?: string }) {
  const section = sectionFor(usePathname());
  if (!section || !SECTION_GROUPS[section.id]) return null;

  return (
    <ScrollArea className={cn("h-full", thinScrollbar, className)} viewportClassName="pr-2">
      <SideNavLinks />
    </ScrollArea>
  );
}

// the links without a scroller, for a parent that already scrolls
export function SideNavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const section = sectionFor(pathname);
  const groups = section && SECTION_GROUPS[section.id];
  const ref = React.useRef<HTMLElement>(null);

  // brings the current row into view when landing straight on a page far down the list
  React.useEffect(() => {
    ref.current?.querySelector('[aria-current="page"]')?.scrollIntoView({ block: "nearest" });
  }, [pathname]);

  if (!section || !groups) return null;

  return (
    <SidebarContent ref={ref} aria-label={section.label} className="flex-none overflow-visible">
      <SidebarGroup>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={pathname === section.href}>
              <Link href={section.href} onClick={onNavigate}>
                Overview
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
      {groups.map((group) => {
        const Icon = GROUP_ICONS[group.label];
        return (
          <SidebarGroup key={group.label}>
            {groups.length > 1 && (
              <SidebarGroupLabel>
                {Icon && <Icon />}
                {group.label}
              </SidebarGroupLabel>
            )}
            <SidebarMenu>
              {group.items.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton asChild isActive={pathname === item.href}>
                    <Link href={item.href} prefetch={false} onClick={onNavigate}>
                      {item.name}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        );
      })}
    </SidebarContent>
  );
}
