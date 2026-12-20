"use client";

import { useState } from "react";
import {
  BadgeCheckIcon,
  BarChartIcon,
  ChevronDownIcon,
  CopyIcon,
  HandshakeIcon,
  HeadphonesIcon,
  HomeIcon,
  MonitorIcon,
  PieChartIcon,
  SettingsIcon,
  TransferIcon,
  WalletIcon,
  type WorldStreetIcon,
} from "@worldstreet/icons";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

type Item = { name: string; Icon: WorldStreetIcon; badge?: string; sub?: string[]; plain?: boolean };

const WORKSPACE: Item[] = [
  { name: "Overview", Icon: HomeIcon },
  { name: "Trading accounts", Icon: BarChartIcon },
  { name: "My wallet", Icon: WalletIcon },
  { name: "Transactions", Icon: TransferIcon, sub: ["All activity", "Deposits", "Withdrawals", "Transfers"] },
  { name: "Copy trading", Icon: CopyIcon, badge: "New" },
];

const EXPLORE: Item[] = [
  { name: "Partner program", Icon: HandshakeIcon },
  { name: "Request PAMM", Icon: PieChartIcon },
  { name: "Trading platforms", Icon: MonitorIcon },
  { name: "Verification", Icon: BadgeCheckIcon, plain: true },
  { name: "Support", Icon: HeadphonesIcon },
];

const SETTINGS: Item = { name: "Settings", Icon: SettingsIcon, plain: true };

export default function SidebarDemo() {
  const [current, setCurrent] = useState("Overview");
  const [expanded, setExpanded] = useState(false);
  const sub = WORKSPACE.find((i) => i.sub?.includes(current));
  const showSub = expanded || Boolean(sub);

  const row = ({ name, Icon, badge, sub: subs, plain }: Item) => {
    const active = current === name || Boolean(subs?.includes(current));
    return (
      <SidebarMenuItem key={name}>
        <SidebarMenuButton
          tooltip={name}
          isActive={active && !subs}
          aria-expanded={subs ? showSub : undefined}
          onClick={() => (subs ? setExpanded((v) => !v) : setCurrent(name))}
          className={cn(subs && active && "bg-surface-default text-fg")}
        >
          <Icon data-filled={(!plain && active) || undefined} />
          <span>{name}</span>
          {badge ? <SidebarMenuBadge>{badge}</SidebarMenuBadge> : null}
          {subs ? <ChevronDownIcon className={cn("ml-auto size-glyph-sm transition-transform motion-reduce:transition-none", showSub && "rotate-180")} /> : null}
        </SidebarMenuButton>
        {subs && showSub ? (
          <SidebarMenuSub>
            {subs.map((s) => (
              <SidebarMenuSubItem key={s}>
                <SidebarMenuSubButton asChild isActive={current === s}>
                  <button type="button" onClick={() => setCurrent(s)}>
                    <span>{s}</span>
                  </button>
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>
            ))}
          </SidebarMenuSub>
        ) : null}
      </SidebarMenuItem>
    );
  };

  return (
    <SidebarProvider className="h-full">
      <Sidebar collapsible="icon">
        <SidebarHeader className="px-3 py-stack-sm">
          <span className="type-heading-4 text-fg group-data-[icon-only=true]/sidebar:hidden">Worldstreet®</span>
          <span className="hidden type-heading-4 text-fg group-data-[icon-only=true]/sidebar:block">W</span>
          <span className="type-caption text-fg-muted group-data-[icon-only=true]/sidebar:hidden">Client portal</span>
        </SidebarHeader>
        <SidebarContent aria-label="Workspace">
          <SidebarGroup>
            <SidebarMenu>{WORKSPACE.map(row)}</SidebarMenu>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Explore</SidebarGroupLabel>
            <SidebarMenu>{EXPLORE.map(row)}</SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>{row(SETTINGS)}</SidebarMenu>
          <div className="flex items-center gap-stack-sm px-3 py-stack-sm">
            <Avatar size="sm">
              <AvatarFallback>AO</AvatarFallback>
            </Avatar>
            <div className="flex min-w-0 flex-col group-data-[icon-only=true]/sidebar:hidden">
              <span className="truncate type-label text-fg">Ada Obi</span>
              <span className="type-caption text-fg-muted">Personal account</span>
            </div>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset className="gap-stack-md p-card">
        <SidebarTrigger />
        <h3 className="type-heading-4 text-fg">{current}</h3>
        <p className="type-body-sm text-fg-muted">
          Rows are 40px tall with rounded-control corners. The current row has a clear brand tint and a filled icon. Transactions opens a sub-list. Close the sidebar and the icons stay.
        </p>
      </SidebarInset>
    </SidebarProvider>
  );
}
