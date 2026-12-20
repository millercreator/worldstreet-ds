"use client";

import * as React from "react";
import { SidebarIcon } from "@worldstreet/icons";
import { Slot } from "radix-ui";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useIsMobile } from "@/lib/use-media-query";
import { cn } from "@/lib/utils";

type SidebarContextProps = {
  open: boolean;
  setOpen: (open: boolean) => void;
  openMobile: boolean;
  setOpenMobile: (open: boolean) => void;
  isMobile: boolean;
  toggleSidebar: () => void;
};

const SidebarContext = React.createContext<SidebarContextProps | null>(null);

function useSidebar() {
  const context = React.useContext(SidebarContext);
  if (!context) throw new Error("useSidebar must be used within a SidebarProvider.");
  return context;
}

function SidebarProvider({
  defaultOpen = true,
  open: openProp,
  onOpenChange,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const isMobile = useIsMobile();
  const [openMobile, setOpenMobile] = React.useState(false);
  const [openState, setOpenState] = React.useState(defaultOpen);
  const open = openProp ?? openState;

  const setOpen = React.useCallback(
    (value: boolean) => {
      if (onOpenChange) onOpenChange(value);
      else setOpenState(value);
    },
    [onOpenChange],
  );

  const toggleSidebar = React.useCallback(
    () => (isMobile ? setOpenMobile((v) => !v) : setOpen(!open)),
    [isMobile, open, setOpen],
  );

  const value = React.useMemo(
    () => ({ open, setOpen, openMobile, setOpenMobile, isMobile, toggleSidebar }),
    [open, setOpen, openMobile, isMobile, toggleSidebar],
  );

  return (
    <SidebarContext.Provider value={value}>
      <div data-slot="sidebar-wrapper" className={cn("flex min-h-0 w-full", className)} {...props}>
        {children}
      </div>
    </SidebarContext.Provider>
  );
}

function Sidebar({
  side = "left",
  collapsible = "offcanvas",
  className,
  children,
  ...props
}: React.ComponentProps<"aside"> & {
  side?: "left" | "right";
  collapsible?: "offcanvas" | "icon" | "none";
}) {
  const { open, isMobile, openMobile, setOpenMobile } = useSidebar();

  if (collapsible === "none") {
    return (
      <aside data-slot="sidebar" className={cn("flex h-full w-64 shrink-0 flex-col text-fg", className)} {...props}>
        {children}
      </aside>
    );
  }

  if (isMobile) {
    return (
      <Sheet open={openMobile} onOpenChange={setOpenMobile}>
        <SheetContent side={side} showCloseButton={false} data-slot="sidebar" data-mobile="true" className="w-72 p-0">
          <SheetHeader className="sr-only">
            <SheetTitle>Menu</SheetTitle>
            <SheetDescription>Navigation links</SheetDescription>
          </SheetHeader>
          <div className="flex h-full w-full flex-col">{children}</div>
        </SheetContent>
      </Sheet>
    );
  }

  const icon = collapsible === "icon";
  const iconOnly = icon && !open;

  return (
    <aside
      data-slot="sidebar"
      data-state={open ? "expanded" : "collapsed"}
      data-side={side}
      data-icon-only={iconOnly}
      inert={!open && !icon}
      className={cn(
        "group/sidebar h-full shrink-0 overflow-hidden text-fg transition-[width] duration-standard ease-standard motion-reduce:transition-none",
        open ? "w-64" : icon ? "w-16" : "w-0",
        side === "right" && "order-last",
        className,
      )}
      {...props}
    >
      <div className={cn("flex h-full flex-col", icon ? "w-full" : "w-64")}>{children}</div>
    </aside>
  );
}

function SidebarTrigger({ className, onClick, ...props }: React.ComponentProps<typeof Button>) {
  const { toggleSidebar } = useSidebar();

  return (
    <Button
      data-slot="sidebar-trigger"
      variant="ghost"
      size="icon-sm"
      aria-label="Toggle sidebar"
      className={className}
      onClick={(event) => {
        onClick?.(event);
        toggleSidebar();
      }}
      {...props}
    >
      <SidebarIcon />
    </Button>
  );
}

function SidebarInset({ className, ...props }: React.ComponentProps<"main">) {
  return <main data-slot="sidebar-inset" className={cn("relative flex min-w-0 flex-1 flex-col", className)} {...props} />;
}

function SidebarHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sidebar-header" className={cn("flex flex-col gap-stack-sm p-2", className)} {...props} />;
}

function SidebarFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sidebar-footer" className={cn("flex flex-col gap-stack-sm p-2", className)} {...props} />;
}

function SidebarContent({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      data-slot="sidebar-content"
      className={cn("flex min-h-0 flex-1 flex-col gap-stack-md overflow-y-auto p-2", className)}
      {...props}
    />
  );
}

function SidebarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sidebar-group" className={cn("flex min-w-0 flex-col gap-1", className)} {...props} />;
}

function SidebarGroupLabel({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"h2"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "h2";

  return (
    <Comp
      data-slot="sidebar-group-label"
      className={cn(
        "flex shrink-0 items-center gap-icon-gap px-3 pb-1 type-overline text-fg-muted group-data-[icon-only=true]/sidebar:hidden [&_svg:not([class*='size-'])]:size-icon-sm",
        className,
      )}
      {...props}
    />
  );
}

function SidebarMenu({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul data-slot="sidebar-menu" className={cn("flex w-full min-w-0 flex-col gap-1", className)} {...props} />;
}

function SidebarMenuItem({ className, ...props }: React.ComponentProps<"li">) {
  return <li data-slot="sidebar-menu-item" className={cn("group/menu-item relative flex flex-col", className)} {...props} />;
}

const rowClass =
  "press flex h-control-md w-full min-w-0 shrink-0 cursor-pointer items-center gap-stack-sm rounded-control px-3 text-left type-label text-fg-muted transition-[color,background-color,scale] select-none hover:bg-surface-hover hover:text-fg disabled:pointer-events-none disabled:opacity-disabled aria-disabled:pointer-events-none aria-disabled:opacity-disabled motion-reduce:transition-none data-[active=true]:bg-surface-default data-[active=true]:text-fg data-[active=true]:[&_svg]:animate-pop [&>span:first-of-type]:truncate group-data-[icon-only=true]/sidebar:[&>span:first-of-type]:sr-only group-data-[icon-only=true]/sidebar:[&>[data-slot=sidebar-menu-badge]]:hidden group-data-[icon-only=true]/sidebar:[&>svg:not(:first-child)]:hidden [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-icon-md";
  "press flex h-control-md w-full min-w-0 shrink-0 cursor-pointer items-center gap-icon-gap rounded-control px-control-x-sm text-left type-body text-fg-muted transition-[color,background-color,scale] select-none hover:bg-surface-hover hover:text-fg disabled:pointer-events-none disabled:opacity-disabled aria-disabled:pointer-events-none aria-disabled:opacity-disabled motion-reduce:transition-none data-[active=true]:bg-surface-strong data-[active=true]:font-semibold data-[active=true]:text-fg [&>span:last-child]:truncate [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-icon-md";

function SidebarMenuButton({
  asChild = false,
  isActive = false,
  className,
  ...props
}: React.ComponentProps<"button"> & { asChild?: boolean; isActive?: boolean }) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="sidebar-menu-button"
      data-active={isActive}
      aria-current={isActive ? "page" : undefined}
      className={cn(rowClass, "", className)}
      {...props}
    />
  );
}

function SidebarMenuBadge({ className, ...props }: React.ComponentProps<typeof Badge>) {
  return <Badge data-slot="sidebar-menu-badge" variant="secondary" className={cn("ml-auto", className)} {...props} />;
}

function SidebarMenuSub({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul data-slot="sidebar-menu-sub" className={cn("flex min-w-0 flex-col gap-1 pt-1 pl-8 group-data-[icon-only=true]/sidebar:hidden", className)} {...props} />;
}

function SidebarMenuSubItem({ className, ...props }: React.ComponentProps<"li">) {
  return <li data-slot="sidebar-menu-sub-item" className={cn("relative flex flex-col", className)} {...props} />;
}

function SidebarMenuSubButton({
  asChild = false,
  isActive = false,
  className,
  ...props
}: React.ComponentProps<"a"> & { asChild?: boolean; isActive?: boolean }) {
  const Comp = asChild ? Slot.Root : "a";

  return (
    <Comp
      data-slot="sidebar-menu-sub-button"
      data-active={isActive}
      aria-current={isActive ? "page" : undefined}
      className={cn(rowClass, className)}
      {...props}
    />
  );
}

export {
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
  useSidebar,
};
