import { components, type ComponentItem } from "@/lib/components";
import { foundations } from "@/lib/foundations";

export type NavItem = { name: string; href: string; description?: string; isNew?: boolean };
export type NavGroup = { label: string; items: NavItem[] };

export const SECTIONS = [
  { id: "start", label: "Get started", href: "/mcp" },
  { id: "foundations", label: "Foundations", href: "/foundations" },
  { id: "components", label: "Components", href: "/components" },
  { id: "patterns", label: "Patterns", href: "/patterns" },
  { id: "templates", label: "Templates", href: "/templates" },
  { id: "changelog", label: "Changelog", href: "/changelog" },
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"];

// grouped by the job each one does; anything not listed here shows under Other
const COMPONENT_GROUPS: Record<string, string[]> = {
  Actions: ["button", "togglegroup"],
  Forms: ["textfield", "searchfield", "textarea", "amountinput", "numberfield", "copyfield", "checkbox", "radiogroup", "switch", "slider", "select"],
  "Data display": ["badge", "chip", "avatar", "currencysymbol", "languagesymbol", "card", "table", "rating", "timeline", "carousel", "accordion", "aspectratio"],
  Layout: ["stack", "scrollarea"],
  Navigation: ["sidebar", "tabs", "breadcrumb", "pagination", "navigationmenu"],
  Overlays: ["sheet", "tooltip"],
  Feedback: ["toast", "progress", "notificationbell", "emojireaction"],
  Charts: ["areachart", "barchart", "linechart", "combochart", "donutchart", "sparkchart", "barlist", "categorybar", "progressbar", "progresscircle", "tracker"],
  Platform: ["languageswitcher", "currencyswitcher", "locationswitcher", "regionswitcher"],
};

const library = components.filter((c) => !["patterns", "templates", "labs"].includes(c.category));

function componentGroups(): NavGroup[] {
  const bySlug = new Map(library.map((c) => [c.href.split("/").pop()!, c]));
  const groups = Object.entries(COMPONENT_GROUPS).map(([label, slugs]) => ({
    label,
    items: slugs.flatMap((slug) => {
      const item = bySlug.get(slug);
      bySlug.delete(slug);
      return item ? [item] : [];
    }),
  }));
  if (bySlug.size) groups.push({ label: "Other", items: [...bySlug.values()] });
  groups.push({ label: "Labs", items: of("labs") });
  return groups.filter((group) => group.items.length > 0);
}

const of = (category: ComponentItem["category"]) => components.filter((c) => c.category === category);

export const SECTION_GROUPS: Partial<Record<SectionId, NavGroup[]>> = {
  foundations: [{ label: "Foundations", items: foundations }],
  components: componentGroups(),
  patterns: [{ label: "Patterns", items: of("patterns") }],
  templates: [{ label: "Templates", items: of("templates") }],
};

export function sectionFor(pathname: string) {
  return SECTIONS.find((s) => pathname === s.href || pathname.startsWith(`${s.href}/`));
}

// thins the library bar on this site only
export const thinScrollbar = "[&>[data-slot=scroll-area-scrollbar]]:w-2";
