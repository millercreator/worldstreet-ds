import { createElement, type ReactNode } from "react";
import { MotionIcon } from "@/components/Description/icons";
import { SUPPORT_EMAIL } from "@/lib/legal";

export type Dependency = {
  name: string;
  icon?: ReactNode;
};

export type ComponentProp = {
  name: string;
  type: string;
  default?: string;
  required?: boolean;
  options?: string[];
  control?: "swatch";
  optionColors?: Record<string, string>;
  description: string;
};

export type ComponentCategory =
  | "core"
  | "ai"
  | "navigation"
  | "inputs"
  | "feedback"
  | "display"
  | "patterns"
  | "templates"
  | "labs";

export const CATEGORY_LABELS: Record<ComponentCategory, string> = {
  core: "Core",
  ai: "AI kit",
  navigation: "Navigation",
  inputs: "Inputs",
  feedback: "Feedback",
  display: "Display",
  patterns: "Patterns",
  templates: "Templates",
  labs: "Labs",
};

export const CATEGORY_ORDER: ComponentCategory[] = [
  "core",
  "display",
  "ai",
  "navigation",
  "inputs",
  "feedback",
  "patterns",
  "templates",
  "labs",
];

export type ComponentItem = {
  name: string;
  href: string;
  category: ComponentCategory;
  isNew?: boolean;
  description?: string;
  registry?: string;
  source?: string;
  preview?: string;
  previewScale?: number;
  featured?: boolean;
  dependencies?: Dependency[];
  interaction?: string;
  usage?: string;
  props?: ComponentProp[];
  credits?: string[];
};

export const REGISTRY_HOMEPAGE = "https://github.com/millercreator/worldstreet-ds";
export const REGISTRY_REPO = "millercreator/worldstreet-ds";

export const PANEL_INFO = {
  sourceHint:
    "Click the code icon in the top-right corner to view the source code.",
  keepInMind:
    "Most components here are recreations of great work from around the web. I don't claim to be the original creator - this is my attempt to reverse-engineer, replicate, and often add a few extra features. I've tried to credit everyone; if I missed someone, let me know.",
  contactEmail: SUPPORT_EMAIL,
  contactNote: "Found a bug or issue? Feel free to drop a DM.",
  license: [
    "MIT with the Commons Clause and an attribution requirement. Free to use, modify and ship in personal and commercial projects, closed source included. You own the code once it is in your project.",
    "Credit is required. Any project shipping a WorldStreet component must credit WorldStreet with a visible link back to worldstreet-ds.vercel.app, in a footer, an about page, a credits screen or a README.",
    "Don't strip the credit or the copyright notice from the source you copied.",
    "Don't sell, sublicense or redistribute the components themselves, on their own, bundled into a template, kit, theme or paid course, or ported to another framework.",
    "Don't republish them. No mirrors, no re-uploads, no listing them as your own work.",
    "Don't repackage the registry as a competing component library.",
    "Don't claim authorship of a component or of WorldStreet itself.",
    "The LICENSE file in the repository is the full text and governs. Ask first if your use doesn't fit these rules.",
  ],
} as const;

const allComponents: ComponentItem[] = [
  {
    name: "Folder component",
    href: "/components/foldercomponent",
    category: "display",
    registry: "folder-component",
    description:
      "An animated folder whose cards fan out on hover and lift open on click, with a 3D-tilted flap. Supports color and size (sm/md/lg) props.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/folder-component.tsx`,
    preview: "/componentdemos/foldercomponent.mp4",
    featured: true,
    dependencies: [
      {
        name: "motion",
        icon: createElement(MotionIcon, { className: "h-4 w-4" }),
      },
    ],
    interaction:
      "Hover to fan the cards out, then click to lift the folder open.",
    props: [
      {
        name: "color",
        type: '"black" | "white" | "blue"',
        default: '"black"',
        options: ["black", "white", "blue"],
        control: "swatch",
        optionColors: {
          black: "#000000",
          white: "#ffffff",
          blue: "#50B1FD",
        },
        description:
          "Color theme of the folder, flap, and cards. Each theme sets matching fills, strokes, and inner shadows.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        default: '"md"',
        options: ["sm", "md", "lg"],
        description:
          "Overall scale of the folder. Maps to 0.65× (sm), 1× (md), and 1.35× (lg).",
      },
    ],
    usage: `import { Folder } from "@/components/ui/folder-component",

export function Demo() {
  return <Folder color="blue" size="md" />
}`,
  },
  {
    name: "Bounce sidebar",
    href: "/components/bouncesidebar",
    category: "navigation",
    registry: "bounce-sidebar",
    description:
      "A vertical navigation list with a bouncy, spring-animated active indicator.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/bounce-sidebar.tsx`,
    preview: "/componentdemos/bouncesidebar.mp4",
    dependencies: [
      {
        name: "motion",
        icon: createElement(MotionIcon, { className: "h-4 w-4" }),
      },
    ],
    interaction: "Click any item to spring the bouncing marker over to it.",
    props: [
      {
        name: "items",
        type: "Array<string | { label: string; href?: string } | { label: string; heading: true }>",
        required: true,
        description:
          "Rows rendered as the vertical list. A plain string or an object with a label is a nav item, and href turns it into a link. Add heading: true to render a non-selectable group label the marker skips over.",
      },
      {
        name: "value",
        type: "number",
        description:
          "Active item index for controlled usage. When set, the component won't manage its own state.",
      },
      {
        name: "defaultValue",
        type: "number",
        default: "0",
        description:
          "Initial active index for uncontrolled usage. Ignored when value is provided.",
      },
      {
        name: "onChange",
        type: "(index: number) => void",
        description: "Called with the new index whenever an item is selected.",
      },
      {
        name: "dotColor",
        type: "string",
        default: '"#FCBE11"',
        description:
          "Any CSS color for the bouncing active marker (hex, rgb, hsl, var).",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes merged onto the root <ul> element.",
      },
    ],
    usage: `import { BounceSidebar } from "@/components/ui/bounce-sidebar"
  
  const items = [
    { label: "General", heading: true },
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
  ]
  
  export function Demo() {
    return <BounceSidebar items={items} dotColor="#FCBE11" />
  }`,
  },
  {
    name: "Hook Sidebar",
    href: "/components/hooksidebar",
    category: "navigation",
    registry: "hook-sidebar",
    description:
      "A vertical navigation list with a dashed rail that marks the active item.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/hook-sidebar.tsx`,
    preview: "/componentdemos/hooksiebarvid.mp4",
    dependencies: [
      {
        name: "motion",
        icon: createElement(MotionIcon, { className: "h-4 w-4" }),
      },
    ],
    interaction:
      "Click an item to spring the accent rail down to it. Hovering or tabbing to another row draws a second, dimmer rail that stops where the accent one ends.",
    props: [
      {
        name: "items",
        type: "Array<string | { label: string; href?: string }>",
        required: true,
        description:
          "Rows rendered as the vertical list. A plain string or an object with a label is a nav item, and href turns it into a link.",
      },
      {
        name: "label",
        type: "string",
        description:
          "Group title shown above the list, outside the rail. Omit it for a bare list. Also names the nav for screen readers.",
      },
      {
        name: "value",
        type: "number",
        description:
          "Active item index for controlled usage. When set, it wins over both the URL and internal state.",
      },
      {
        name: "defaultValue",
        type: "number",
        default: "0",
        description:
          "Initial active index. Used only when no item has an href and value is not provided.",
      },
      {
        name: "onChange",
        type: "(index: number) => void",
        description: "Called with the new index whenever an item is selected.",
      },
      {
        name: "color",
        type: "string",
        default: '"#FCBE11"',
        description:
          "Any CSS color for the active rail (hex, rgb, hsl, var). The hover rail stays neutral.",
      },
      {
        name: "dashed",
        type: "boolean",
        default: "true",
        description:
          "Draws the rail and its corner as dashes. Set false for a solid line.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes merged onto the root <nav> element.",
      },
    ],
    usage: `import { HookSidebar } from "@/components/ui/hook-sidebar"

  // any item with an href makes the rail follow the current route
  const display = [
    { label: "Folder", href: "/folder" },
    { label: "Code block", href: "/codeblock" },
  ]

  const navigation = [{ label: "Gooey nav", href: "/gooeynav" }]

  // one HookSidebar per group, stacked
  export function Demo() {
    return (
      <div className="flex flex-col gap-5">
        <HookSidebar label="Display" items={display} />
        <HookSidebar label="Navigation" items={navigation} />
      </div>
    )
  }`,
  },
  {
    name: "Proximity Sidebar",
    href: "/components/proximitysidebar",
    category: "navigation",
    registry: "proximity-sidebar",
    description:
      "An interactive sidebar with proximity hover effects that appears while scrolling and responds to scroll intensity.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/proximity-sidebar.tsx`,
    preview: "/componentdemos/proximitysidebar.mp4",
    dependencies: [
      {
        name: "motion",
        icon: createElement(MotionIcon, { className: "h-4 w-4" }),
      },
    ],
    interaction:
      "Scroll through content to track the current section, then move the pointer near dashes to expand them and click to smooth-scroll to a section.",
    props: [
      {
        name: "sections",
        type: 'Array<{ id: string; label: string; kind?: "title" | "subtitle" | "section" | "body"; level?: 1 | 2 | 3 | 4 | 5 | 6 }>',
        required: true,
        description:
          "Ordered section map used for rendering dashes and scroll targeting. Each id must match an element id present in the page.",
      },
      {
        name: "side",
        type: '"left" | "right"',
        default: '"left"',
        options: ["left", "right"],
        description:
          "Pins the minimap to the chosen side and flips dash transform origin accordingly.",
      },
      {
        name: "activeOffset",
        type: "number",
        default: "0.4",
        description:
          "Viewport anchor ratio used to detect the active section while scrolling (0 = top, 1 = bottom).",
      },
      {
        name: "className",
        type: "string",
        description: "Additional classes for the outer nav wrapper.",
      },
    ],
    usage: `import ProximitySidebar, { type ProximitySection } from "@/components/ui/proximity-sidebar"

const sections = [
  { id: "intro", label: "Introduction", level: 1 },
  { id: "setup", label: "Setup", level: 2 },
  { id: "api", label: "API", kind: "section" },
  { id: "faq", label: "FAQ", kind: "body" },
] satisfies ProximitySection[]

export function Demo() {
  return (
    <aside className="sticky top-20 h-[70vh]">
      <ProximitySidebar
        sections={sections}
        side="left"
        activeOffset={0.4}
      />
    </aside>
  )
}`,
    credits: ["Inspired by devouringdetails.com"],
  },
  {
    name: "Duration Picker",
    href: "/components/durationpicker",
    category: "inputs",
    registry: "duration-picker",
    description:
      "A gooey, spring-animated picker for entering a duration in hours and minutes.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/duration-picker.tsx`,
    preview: "/componentdemos/durationpicker.mp4",
    featured: true,
    dependencies: [
      {
        name: "motion",
        icon: createElement(MotionIcon, { className: "h-4 w-4" }),
      },
      { name: "figma-squircle" },
      { name: "flubber" },
      { name: "react-use-measure" },
      { name: "@radix-ui/react-slot" },
    ],
    interaction:
      "Click the pen to spring the segments apart and start editing — the hours field is focused for you. Type your values; anything past the ceiling (24 hr / 60 min by default) clamps to the max and shakes so you know it was corrected. Click the tick to confirm and watch the pill merge back into one piece.",
    props: [
      {
        name: "value",
        type: "{ hours: number; minutes: number }",
        description:
          "Controlled value. Pair with onChange and the picker will mirror whatever you pass in. Leave it out to let the component manage its own state.",
      },
      {
        name: "defaultValue",
        type: "{ hours: number; minutes: number }",
        default: "{ hours: 0, minutes: 0 }",
        description:
          "Starting value for uncontrolled usage. Ignored when value is provided.",
      },
      {
        name: "onChange",
        type: "(value: DurationValue) => void",
        description:
          "Fires on every keystroke with the current clamped value — listen here if you want to react while the user types.",
      },
      {
        name: "onConfirm",
        type: "(value: DurationValue) => void",
        description:
          "Fires once with the final value when the tick is clicked. This is usually the one you want for saving.",
      },
      {
        name: "onEditingChange",
        type: "(editing: boolean) => void",
        description:
          "Notifies you when the picker enters or leaves edit mode — handy for blocking navigation or dimming surrounding UI while open.",
      },
      {
        name: "defaultEditing",
        type: "boolean",
        default: "false",
        description: "Render the picker already open in edit mode.",
      },
      {
        name: "maxHours",
        type: "number",
        default: "24",
        description:
          "Ceiling for the hours field. Typing past it clamps to this value and shakes the input.",
      },
      {
        name: "maxMinutes",
        type: "number",
        default: "60",
        description:
          "Ceiling for the minutes field. Same clamp-and-shake behavior as maxHours.",
      },
      {
        name: "hoursLabel",
        type: "string",
        default: '"Hr."',
        description:
          "Text rendered after the hours field — swap it for a translation or a terser 'h'.",
      },
      {
        name: "minutesLabel",
        type: "string",
        default: '"Min."',
        description: "Text rendered after the minutes field.",
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description:
          "Dims the control and blocks entering edit mode. Standard form-field behavior.",
      },
      {
        name: "className",
        type: "string",
        description:
          "Extra classes merged onto the root. Every inner part also carries a data-slot attribute (duration-picker, -segment, -input, -toggle) plus data-editing / data-disabled states, so you can restyle from CSS alone.",
      },
    ],
    usage: `"use client"

import DurationPicker, { type DurationValue } from "@/components/ui/duration-picker"
import { useState } from "react"

export function Demo() {
  const [duration, setDuration] = useState<DurationValue>({ hours: 1, minutes: 30 })

  return (
    <DurationPicker
      value={duration}
      onChange={setDuration}                     // fires while typing
      onConfirm={(d) => console.log("saved", d)} // fires when the tick is clicked
    />
  )
}

// Zero-config: it also works fully uncontrolled
// <DurationPicker onConfirm={(d) => console.log("saved", d)} />`,
  },
  {
    name: "Fluid Orb",
    href: "/components/fluidorb",
    category: "ai",
    registry: "fluid-orb",
    description:
      "An animated WebGL orb with drifting fluid shading, inspired by ChatGPT's voice mode.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/fluid-orb.tsx`,
    preview: "/componentdemos/fluidorb.mp4",
    featured: true,
    interaction:
      "Ambient — the color patches drift left, right, up, down and diagonally on their own, blending and reforming with no interaction required. Honors prefers-reduced-motion by holding a still frame.",
    props: [
      {
        name: "color",
        type: "string",
        default: '"#1A73F2"',
        options: ["#1A73F2", "#FF3B30", "#FCBE11", "#34C759"],
        control: "swatch",
        optionColors: {
          "#1A73F2": "#1A73F2",
          "#FF3B30": "#FF3B30",
          "#FCBE11": "#FCBE11",
          "#34C759": "#34C759",
        },
        description:
          "Any hex color for the fluid. The middle and bottom bands are derived from it (a pale tint and the full color), while the top stays white. Defaults to the original blue.",
      },
      {
        name: "size",
        type: "number",
        default: "240",
        description: "Diameter of the orb in pixels.",
      },
      {
        name: "className",
        type: "string",
        description:
          'Extra classes merged onto the root element (data-slot="fluid-orb").',
      },
    ],
    usage: `import FluidOrb from "@/components/ui/fluid-orb"

export function Demo() {
  return <FluidOrb size={280} color="#FCBE11" />
}`,
    credits: ["Inspired by chatgpt.com"],
  },
  {
    name: "Scroll Progress",
    href: "/components/scrollprogressindicator",
    category: "navigation",
    registry: "scroll-progress",
    description:
      "A scroll progress pill that tracks reading position and expands into a squircle menu of sections you can jump to.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/scroll-progress.tsx`,
    preview: "/componentdemos/scrollprogress.mp4",
    dependencies: [
      {
        name: "motion",
        icon: createElement(MotionIcon, { className: "h-4 w-4" }),
      },
    ],
    interaction:
      "Scroll to fill the ring and watch the active section label crossfade in. Click the pill to morph it into a squircle menu, then tap any section to smooth-scroll there. Click outside or press Escape to close.",
    props: [
      {
        name: "sections",
        type: "Array<{ id: string; label: string }>",
        default: "[]",
        description:
          "Ordered sections shown as the reader moves and listed in the menu. Each id must match an element id present in the scrolled content.",
      },
      {
        name: "containerRef",
        type: "React.RefObject<HTMLElement | null>",
        description:
          "Scroll container to track and scroll within. Defaults to the window when omitted.",
      },
      {
        name: "offset",
        type: "number",
        default: "120",
        description:
          "Distance in pixels below the scroller's top edge that a section must cross to be marked active.",
      },
      {
        name: "className",
        type: "string",
        description:
          "Extra classes merged onto the fixed root wrapper — use it to reposition the pill.",
      },
    ],
    usage: `"use client"

import { useRef } from "react"
import ScrollProgress from "@/components/ui/scroll-progress"

const sections = [
  { id: "intro", label: "Introduction" },
  { id: "usage", label: "Usage" },
  { id: "faq", label: "FAQ" },
]

export function Demo() {
  const scrollRef = useRef<HTMLElement>(null)

  return (
    <main ref={scrollRef} className="relative h-full overflow-auto">
      <ScrollProgress containerRef={scrollRef} sections={sections} />

      <section id="intro">{/* ... */}</section>
      <section id="usage">{/* ... */}</section>
      <section id="faq">{/* ... */}</section>
    </main>
  )
}

// Tracks the window with no container ref:
// <ScrollProgress sections={sections} />`,
  },
  {
    name: "Rail TOC",
    href: "/components/railtoc",
    category: "navigation",
    registry: "rail-toc",
    description:
      "A table of contents with a paper plane that flies to the section you're reading.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/rail-toc.tsx`,
    preview: "/componentdemos/railtoc.mp4",
    previewScale: 1.12,
    dependencies: [
      {
        name: "motion",
        icon: createElement(MotionIcon, { className: "h-4 w-4" }),
      },
    ],
    interaction:
      "Scroll the content and the paper plane flies along the rail between headings, turning where the rail bends. Scroll back up and it turns around. The rail behind it is solid and each heading it passes fills in; the rest stays dashed. Click any heading to scroll to it.",
    props: [
      {
        name: "items",
        type: "{ id: string; label: string; depth?: number }[]",
        required: true,
        description:
          "Headings in document order. Each id must match an element id in the content. Depth sets the indent level and defaults to 0.",
      },
      {
        name: "containerRef",
        type: "React.RefObject<HTMLElement | null>",
        description:
          "Scroll container to track and scroll within. Defaults to the window when omitted.",
      },
      {
        name: "offset",
        type: "number",
        default: "96",
        description:
          "Distance in pixels below the scroller's top edge where a heading counts as reached. Clicking an item scrolls its heading to this line.",
      },
      {
        name: "indent",
        type: "number",
        default: "14",
        description: "Horizontal step in pixels for each depth level.",
      },
      {
        name: "title",
        type: "string",
        default: '"On this page"',
        description:
          "Text above the list. It also names the navigation for screen readers.",
      },
      {
        name: "className",
        type: "string",
        description:
          "Extra classes merged onto the root nav. Inner parts carry data-slot attributes (rail-toc-title, -list, -plane) for styling from CSS.",
      },
    ],
    usage: `"use client"

import { useRef } from "react"
import RailToc, { type RailTocItem } from "@/components/ui/rail-toc"

const items: RailTocItem[] = [
  { id: "install", label: "Installation" },
  { id: "requirements", label: "Prerequisites", depth: 1 },
  { id: "usage", label: "Usage" },
]

export function Docs() {
  const scrollRef = useRef<HTMLElement>(null)

  return (
    <main ref={scrollRef} className="flex h-full gap-12 overflow-auto">
      <article>
        <h2 id="install">Installation</h2>
        <h3 id="requirements">Prerequisites</h3>
        <h2 id="usage">Usage</h2>
      </article>
      <aside className="sticky top-4 h-max">
        <RailToc items={items} containerRef={scrollRef} />
      </aside>
    </main>
  )
}

// tracks the window with no container ref
// <RailToc items={items} />`,
    credits: ["Inspired by pinterest.com/pin/1118863101209303811"],
  },
  {
    name: "Code Block",
    href: "/components/codeblock",
    category: "display",
    registry: "code-block",
    description:
      "A clean code block that builds its entire theme from a single accent color. Pass code and a hex, it does the rest.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/code-block.tsx`,
    preview: "/componentdemos/codeblock.mp4",
    dependencies: [
      {
        name: "motion",
        icon: createElement(MotionIcon, { className: "h-4 w-4" }),
      },
      { name: "prism-react-renderer" },
    ],
    interaction:
      "Pick an accent swatch to re-shade the whole block from that color. Hit the copy button to see it spring into a check.",
    props: [
      {
        name: "code",
        type: "string",
        required: true,
        description: "The source code to render.",
      },
      {
        name: "language",
        type: "string",
        default: '"tsx"',
        description:
          'Prism language id, e.g. "tsx", "css", "json", "bash". Also shown as the tag in the header.',
      },
      {
        name: "accent",
        type: "string",
        default: '"#FCBE11"',
        options: ["#FCBE11", "#1A73F2", "#FF3B30", "#34C759"],
        control: "swatch",
        optionColors: {
          "#FCBE11": "#FCBE11",
          "#1A73F2": "#1A73F2",
          "#FF3B30": "#FF3B30",
          "#34C759": "#34C759",
        },
        description:
          "Any hex color. The whole theme is shades of it: the darkest shade is the background, tokens are tints of the accent, and the lightest text is always white.",
      },
      {
        name: "mode",
        type: '"auto" | "dark" | "light"',
        default: '"auto"',
        description:
          "Color scheme. Auto follows the page theme (html dark/light class, data-theme, or OS preference). Pass dark or light to pin a palette: dark puts light tints of the accent on a dark surface, light flips the ramp.",
      },
      {
        name: "filename",
        type: "string",
        description:
          "Filename or path shown on the left of the header. Falls back to the language id when omitted.",
      },
      {
        name: "showFrame",
        type: "boolean",
        default: "true",
        description:
          "Toggles the outer layout — background, border, rounded corners, and header. Turn off to render nothing but the highlighted code.",
      },
      {
        name: "showHeader",
        type: "boolean",
        default: "true",
        description:
          "Toggles the header bar. When hidden, the copy button floats over the top-right corner instead. Ignored when showFrame is off.",
      },
      {
        name: "showLineNumbers",
        type: "boolean",
        default: "true",
        description: "Toggles the line-number gutter.",
      },
      {
        name: "showCopyButton",
        type: "boolean",
        default: "true",
        description: "Toggles the copy-to-clipboard button.",
      },
      {
        name: "highlightLines",
        type: "number[]",
        description:
          "Optional 1-based line numbers to highlight with a soft accent wash. Off when omitted.",
      },
      {
        name: "className",
        type: "string",
        description:
          'Extra classes merged onto the root element (data-slot="code-block") — use it for width and max-height.',
      },
    ],
    usage: `import CodeBlock from "@/components/ui/code-block"

export function Demo() {
  return (
    <CodeBlock
      code={\`const greet = (name: string) => \\\`Hello, \\\${name}!\\\`\`}
      language="ts"
      accent="#FCBE11"
      filename="greet.ts"
    />
  )
}`,
  },
  {
    name: "Gravity Letters",
    href: "/components/gravityletters",
    category: "display",
    registry: "gravity-letters",
    description:
      "A playful gravity field where letters, numbers, emoji, or any components you pass fall and pile up like real objects.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/gravity-letters.tsx`,
    preview: "/componentdemos/gravityletters.mp4",
    featured: true,
    interaction:
      "Click or tap anywhere to drop a glyph, or press and hold to pour a steady stream. Glyphs tumble as they fall, bounce softly when they land, and pile up into rounded hills. On phones, tilt the device to spill the pile toward the low side. Honors prefers-reduced-motion.",
    props: [
      {
        name: "type",
        type: '"letters" | "numbers" | "both"',
        default: '"letters"',
        options: ["letters", "numbers", "both"],
        description:
          "Which pool to draw from: letters, digits, or both. Ignored when items is set.",
      },
      {
        name: "items",
        type: "React.ReactNode[]",
        description:
          "Your own drop pool: emoji, icons, or any components. Each drop picks a random entry. Overrides type.",
      },
      {
        name: "gravity",
        type: "number",
        default: "800",
        description:
          "Downward acceleration in px/s². Lower is floatier, higher is heavier.",
      },
      {
        name: "size",
        type: "number",
        default: "28",
        description:
          "Base glyph size in pixels. Each drop varies slightly around it.",
      },
      {
        name: "color",
        type: "string",
        default: '"currentColor"',
        options: ["#1A73F2", "#AF52DE", "#FF3B30", "#FCBE11", "#34C759"],
        control: "swatch",
        optionColors: {
          "#1A73F2": "#1A73F2",
          "#AF52DE": "#AF52DE",
          "#FF3B30": "#FF3B30",
          "#FCBE11": "#FCBE11",
          "#34C759": "#34C759",
        },
        description:
          "Glyph color. Defaults to currentColor so it follows your theme.",
      },
      {
        name: "maxGlyphs",
        type: "number",
        default: "Infinity",
        description:
          "Max glyphs kept in the field; past the cap the oldest fade out. Unlimited by default.",
      },
      {
        name: "deviceTilt",
        type: "boolean",
        default: "true",
        description:
          "Tilting a phone spills the pile toward the low side. iOS asks for motion permission on the first tap.",
      },
      {
        name: "className",
        type: "string",
        description:
          "Extra classes for the root element. Use it to size the field.",
      },
    ],
    usage: `import GravityLetters from "@/components/ui/gravity-letters"

export function Demo() {
  return (
    <GravityLetters type="letters" className="h-96 w-full rounded-2xl border">
      {/* anything you render inside stays clickable-through */}
      <p className="absolute inset-0 grid place-items-center text-14 text-muted-foreground">
        Click anywhere
      </p>
    </GravityLetters>
  )
}

// Digits instead:
// <GravityLetters type="numbers" />

// Or drop your own content: emoji, icons, any component:
// <GravityLetters items={["🍎", "🍊", "🍇", <Sparkles key="s" className="size-icon-lg" />]} />`,
  },
  {
    name: "OTP Input",
    href: "/components/otpinput",
    category: "inputs",
    registry: "otp-input",
    description:
      "A one-time-code input whose characters roll into place behind a caret that slides from slot to slot.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/otp-input.tsx`,
    preview: "/componentdemos/otpinput.mp4",
    featured: true,
    dependencies: [
      {
        name: "motion",
        icon: createElement(MotionIcon, { className: "h-4 w-4" }),
      },
    ],
    interaction:
      "Type to fill each slot and move to the next one. Backspace clears a slot in place, then steps back on the next press. Arrow keys move between slots, and a caret slides along with you. Pasting a code, or letting the phone autofill one from a text message, drops it straight in. Set the status to turn the slots green, or shake them red on a wrong code.",
    props: [
      {
        name: "length",
        type: "number",
        default: "6",
        description:
          "How many boxes to render, so a 4 digit code is length={4}. Any count works.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        default: '"md"',
        options: ["sm", "md", "lg"],
        description:
          "Overall scale of the boxes. Maps to 40px (sm), 48px (md), and 56px (lg), and carries the text, caret, and gaps with it.",
      },
      {
        name: "value",
        type: "string",
        description:
          "The current code. Pass it to control the input yourself; leave it out to let the component track its own state.",
      },
      {
        name: "defaultValue",
        type: "string",
        default: '""',
        description: "Starting code when the input is uncontrolled.",
      },
      {
        name: "onChange",
        type: "(value: string) => void",
        description: "Fires on every edit with the full code so far.",
      },
      {
        name: "onComplete",
        type: "(value: string) => void",
        description: "Fires once the last slot is filled.",
      },
      {
        name: "type",
        type: '"numbers" | "letters" | "both"',
        default: '"numbers"',
        options: ["numbers", "letters", "both"],
        description:
          "Which characters a slot accepts. Anything else is ignored, including on paste.",
      },
      {
        name: "status",
        type: '"idle" | "success" | "error"',
        default: '"idle"',
        options: ["idle", "success", "error"],
        description:
          "Drives the feedback state. Success traces a green ring around each box in turn, error rings them red and shakes the row once.",
      },
      {
        name: "mask",
        type: "boolean",
        default: "false",
        description: "Hides the characters, like a password field.",
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description: "Blocks input and dims every slot.",
      },
      {
        name: "autoFocus",
        type: "boolean",
        default: "false",
        description: "Focuses the first slot on mount.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes for the row that wraps the slots.",
      },
      {
        name: "slotClassName",
        type: "string",
        description: "Extra classes for each slot, for sizing and colors.",
      },
    ],
    usage: `import { useState } from "react"
import OtpInput, { type OtpStatus } from "@/components/ui/otp-input"

export function Demo() {
  const [status, setStatus] = useState<OtpStatus>("idle")

  return (
    <OtpInput
      length={6}
      size="md"
      status={status}
      onChange={() => setStatus("idle")}
      onComplete={(code) => setStatus(checkCode(code) ? "success" : "error")}
    />
  )
}`,
  },
  {
    name: "Password input",
    href: "/components/passwordinput",
    category: "inputs",
    registry: "password-input",
    description:
      "A password field with an eye toggle to show or hide what you type, and a strength meter that shows the password level as you type.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/password-input.tsx`,
    preview: "/componentdemos/passwordinput.mp4",
    dependencies: [
      {
        name: "motion",
        icon: createElement(MotionIcon, { className: "h-4 w-4" }),
      },
    ],
    interaction:
      "Click the eye to show your password; click again to hide it. Once you start typing, a strength bar slides in below and fills as the password gets stronger.",
    props: [
      {
        name: "value",
        type: "string",
        description:
          "The current password. Pass it to control the input yourself; leave it out to let the component track its own state.",
      },
      {
        name: "defaultValue",
        type: "string",
        default: '""',
        description: "Starting password when the input is uncontrolled.",
      },
      {
        name: "onChange",
        type: "(value: string) => void",
        description: "Fires on every edit with the full password.",
      },
      {
        name: "defaultVisible",
        type: "boolean",
        default: "false",
        description: "Starts with the password shown.",
      },
      {
        name: "onVisibleChange",
        type: "(visible: boolean) => void",
        description: "Fires when the eye shows or hides the password.",
      },
      {
        name: "strength",
        type: "boolean",
        default: "true",
        description:
          "Shows the four step strength bar under the field once there is something typed, labeled Weak, Fair, Good or Strong.",
      },
      {
        name: "placeholder",
        type: "string",
        description: "Text shown while the field is empty.",
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description: "Blocks input and dims the whole field.",
      },
      {
        name: "className",
        type: "string",
        description:
          "Extra classes for the wrapper around the field and the bar.",
      },
      {
        name: "inputClassName",
        type: "string",
        description:
          "Extra classes for the native input. Any other input prop, like name or autoComplete, goes to it as well.",
      },
    ],
    usage: `import { useState } from "react"
import PasswordInput from "@/components/ui/password-input"

export function Demo() {
  const [password, setPassword] = useState("")

  return (
    <PasswordInput
      name="password"
      autoComplete="new-password"
      placeholder="Enter a password"
      value={password}
      onChange={setPassword}
    />
  )
}`,
  },
  {
    name: "Theme selector",
    href: "/components/themeselector",
    category: "inputs",
    isNew: true,
    registry: "theme-selector",
    description:
      "A row of miniature app previews, one per theme, with a ring that marks the one you pick.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/theme-selector.tsx`,
    preview: "/componentdemos/themetoggle.mp4",
    interaction:
      "Hover a preview and a faint ring shows around it; click it and a solid ring marks it as selected. Arrow keys move between themes and select as they go; Home and End jump to the first and last.",
    props: [
      {
        name: "themes",
        type: "ThemeOption[]",
        default: "DEFAULT_THEMES",
        description:
          "The themes to show, each with a value, a label and a palette of six colors for its preview. Defaults to light and dark.",
      },
      {
        name: "value",
        type: "string | null",
        description:
          "The selected theme. Pass it to control the selector yourself; leave it out to let the component track its own state. Pass null until your theme is known, like during server rendering, so nothing is selected yet.",
      },
      {
        name: "defaultValue",
        type: "string",
        description:
          "Starting theme when uncontrolled. Falls back to the first theme.",
      },
      {
        name: "onChange",
        type: "(value: string) => void",
        description:
          "Fires with the new value when a different theme is picked.",
      },
      {
        name: "labels",
        type: "boolean",
        default: "true",
        description:
          "Shows each theme's label under its preview, brightened on the selected one.",
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description: "Blocks selection and dims every preview.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes for the row that wraps the previews.",
      },
      {
        name: "itemClassName",
        type: "string",
        description:
          "Extra classes for each preview, for sizing. Each one is w-40 at a 4:3 ratio by default, and everything inside scales with it.",
      },
    ],
    usage: `"use client"

import { useSyncExternalStore } from "react"
import { useTheme } from "next-themes"
import ThemeSelector from "@/components/ui/theme-selector"

const subscribe = () => () => {}

export function Demo() {
  const { resolvedTheme, setTheme } = useTheme()
  // the server can't know the theme, so select nothing until hydration is done
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false)

  return (
    <ThemeSelector
      value={hydrated ? (resolvedTheme ?? null) : null}
      onChange={setTheme}
    />
  )
}

// No theme library? Toggle the class yourself:
// const [theme, setTheme] = useState<string | null>(null)
// useEffect(() => setTheme(localStorage.theme ?? "dark"), [])
// useEffect(() => {
//   if (!theme) return
//   document.documentElement.classList.toggle("dark", theme === "dark")
//   localStorage.theme = theme
// }, [theme])
// <ThemeSelector value={theme} onChange={setTheme} />`,
  },
  {
    name: "Toast",
    href: "/components/toast",
    category: "feedback",
    isNew: true,
    registry: "toast",
    description:
      "A toast notification with animated status icons, built on Sonner.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/toast.tsx`,
    preview: "/componentdemos/toast.mp4",
    dependencies: [
      { name: "sonner" },
      {
        name: "motion",
        icon: createElement(MotionIcon, { className: "h-4 w-4" }),
      },
      { name: "figma-squircle" },
    ],
    interaction:
      "Toasts stack in a corner and fan out when you hover them. Each status pops in with its own icon, and a promise toast morphs from a spinner into a check or a cross in place. Swipe one away, press its action, or hover it to show the close button. Honors prefers-reduced-motion.",
    props: [
      {
        name: "toast(title, options)",
        type: "(title: ReactNode, options?: ToastOptions) => string | number",
        description:
          "Shows a plain toast and returns its id. toast.success, toast.error, toast.warning, toast.info and toast.loading take the same arguments and add a status icon.",
      },
      {
        name: "toast.promise",
        type: "(task: Promise<T> | (() => Promise<T>), messages, options?) => Promise<T>",
        description:
          "Shows messages.loading until the task settles, then swaps to messages.success or messages.error in the same toast. Either can be a function of the result.",
      },
      {
        name: "description",
        type: "ReactNode",
        description: "Muted second line under the title.",
      },
      {
        name: "action",
        type: "{ label: string; onClick: () => void }",
        description:
          "A pill button on the right. Clicking it runs onClick and closes the toast.",
      },
      {
        name: "duration",
        type: "number",
        default: "4000",
        description:
          "Milliseconds before the toast closes. Loading toasts stay until updated or dismissed.",
      },
      {
        name: "id",
        type: "string | number",
        description:
          "Reuse an id to update a toast that is already showing instead of adding a new one.",
      },
      {
        name: "dismissible",
        type: "boolean",
        default: "true",
        description: "Shows the close button and allows swiping it away.",
      },
      {
        name: "position",
        type: '"top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right"',
        default: '"bottom-right"',
        description:
          "On Toaster, where the stack sits. Toaster takes the rest of Sonner's Toaster props too, like expand, visibleToasts, offset, duration and hotkey. Dark mode follows your .dark class.",
      },
      {
        name: "gap",
        type: "number",
        default: "10",
        description: "On Toaster, the space in pixels between expanded toasts.",
      },
    ],
    usage: `"use client"

import { Toaster, toast } from "@/components/ui/toast"

const save = () => fetch("/api/save", { method: "POST" })

// mount Toaster once, in your root layout
export function Demo() {
  return (
    <>
      <button
        onClick={() =>
          toast.promise(save(), {
            loading: "Saving",
            success: "Saved",
            error: "Couldn't save",
          })
        }
      >
        Save
      </button>
      <Toaster />
    </>
  )
}`,
    credits: ["Built on Sonner by Emil Kowalski"],
  },
  {
    name: "GitHub activity",
    href: "/components/githubactivity",
    category: "display",
    registry: "github-activity",
    description:
      "A contribution heatmap with a footer panel that expands over the grid to rank your top repositories.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/github-activity.tsx`,
    preview: "/componentdemos/githubgraphcomponentblack.mp4",
    dependencies: [
      {
        name: "motion",
        icon: createElement(MotionIcon, { className: "h-4 w-4" }),
      },
    ],
    interaction:
      "Click the chevron to expand the top repositories over the grid, and again to collapse them back into the stack. Hover any cell for its count and date.",
    props: [
      {
        name: "username",
        type: "string",
        description: "The GitHub username you want the data for.",
      },
      {
        name: "contributions",
        type: "Contribution[]",
        default: "[]",
        description: "Your own contribution data, instead of a username.",
      },
      {
        name: "repos",
        type: "RepoContribution[]",
        default: "[]",
        description: "The repositories listed in the footer, highest first.",
      },
      {
        name: "year",
        type: "number",
        description:
          "Year shown in the heading. Defaults to the year of the last contribution.",
      },
      {
        name: "accent",
        type: "string | string[]",
        default: '"#39d353"',
        description: "The color of the contribution squares.",
      },
      {
        name: "cellSize",
        type: "number",
        default: "11",
        description: "Size of each day square in pixels.",
      },
      {
        name: "months",
        type: "number",
        default: "12",
        description: "How many months of history to show.",
      },
      {
        name: "showMonths",
        type: "boolean",
        default: "false",
        description: "Adds a row of month names above the grid.",
      },
      {
        name: "label",
        type: "string",
        default: '"Top contributions in:"',
        description: "Text shown in the footer next to the avatars.",
      },
      {
        name: "defaultOpen",
        type: "boolean",
        default: "false",
        description:
          "Starts with the repository panel open. Ignored when open is set.",
      },
      {
        name: "open",
        type: "boolean",
        description:
          "Panel state for controlled usage. When set, the component stops managing its own state.",
      },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        description: "Called with the next state when the chevron is clicked.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes for the card that wraps the grid.",
      },
    ],
    usage: `import GitHubActivity from "@/components/ui/github-activity"

export function Demo() {
  return <GitHubActivity username="octocat" />
}

// or pass everything yourself
<GitHubActivity
  contributions={contributions}
  repos={[{ name: "Zero mail", count: 412, logo: <ZeroIcon /> }]}
  accent={["#0e4429", "#006d32", "#26a641", "#39d353"]}
/>`,
  },
  {
    name: "Emoji reaction",
    href: "/components/emojireaction",
    category: "feedback",
    registry: "emoji-reaction",
    description:
      "A tapback-style reaction button that opens a bar of Apple emoji and sends copies of your pick floating up out of it.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/emoji-reaction.tsx`,
    preview: "/componentdemos/emojireaction.mp4",
    dependencies: [
      {
        name: "motion",
        icon: createElement(MotionIcon, { className: "h-4 w-4" }),
      },
      { name: "react-apple-emojis" },
      { name: "@worldstreet/icons" },
      { name: "@radix-ui/react-slot" },
    ],
    interaction:
      "Click the button to pop the emoji bar open, or press and drag straight onto an emoji to pick it in one gesture. Hover an emoji to lift it. Pick one and 5 copies stream up off it, drifting apart, shrinking, and blurring out of focus as they climb. Hold the emoji down to keep them coming. The bar flips below the button when there's no room above, and arrow keys move along it. While it's open the button turns into a cross; click that, click outside, or press Escape to close. The button then shows your last pick.",
    props: [
      {
        name: "emojis",
        type: "string[]",
        default: "5 default faces",
        description:
          "Apple emoji names shown in the bar, hyphenated as on Emojipedia. Anything beyond the five defaults needs emojiData too.",
      },
      {
        name: "emojiData",
        type: "EmojiData",
        description:
          "Emoji name to image map passed to EmojiProvider. Defaults to the five bundled faces; pass react-apple-emojis/src/data.json for the full set.",
      },
      {
        name: "onReact",
        type: "(name: string) => void",
        description:
          "Called with the emoji name every time one is picked, including each repeat while it's held down.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        default: '"md"',
        options: ["sm", "md", "lg"],
        description: "Scale of the button, the bar, and the emoji that fly up.",
      },
      {
        name: "align",
        type: '"left" | "center" | "right"',
        default: '"center"',
        options: ["left", "center", "right"],
        description:
          "Which edge of the bar lines up with the trigger. It still shifts inward when it would run off screen.",
      },
      {
        name: "asChild",
        type: "boolean",
        default: "false",
        description:
          "Uses your own child as the trigger instead of the built-in button, so the bar can hang off a message, card, or image.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes merged onto the root element.",
      },
    ],
    usage: `import { EmojiReaction } from "@/components/ui/emoji-reaction"

export function Demo() {
  return <EmojiReaction onReact={(name) => console.log(name)} />
}

// or hang the bar off your own element
<EmojiReaction asChild>
  <button className="rounded-lg bg-card p-4">Nice work</button>
</EmojiReaction>`,
  },
  {
    name: "Notification bell",
    href: "/components/notificationbell",
    category: "feedback",
    registry: "notification-bell",
    description: "An iOS-style notification bell with an unread count badge.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/notification-bell.tsx`,
    preview: "/componentdemos/notification.mp4",
    dependencies: [
      {
        name: "motion",
        icon: createElement(MotionIcon, { className: "h-4 w-4" }),
      },
      { name: "@radix-ui/react-slot" },
    ],
    interaction:
      "Press plus to add a notification, minus to clear one. The bell swings when one lands and the count rolls to the new number. Add a few fast and it swings harder. The badge shrinks away at zero.",
    props: [
      {
        name: "count",
        type: "number",
        default: "0",
        description:
          "Unread total on the badge. The badge is hidden at 0, and fractional or negative values are floored to it.",
      },
      {
        name: "max",
        type: "number",
        default: "99",
        description:
          "Highest number shown. Anything above it displays as the max followed by a plus.",
      },
      {
        name: "variant",
        type: '"count" | "dot"',
        default: '"count"',
        options: ["count", "dot"],
        description:
          "Whether the badge shows the number or a plain dot. The dot appears and leaves on the same counts.",
      },
      {
        name: "size",
        type: "number",
        default: "48",
        description:
          "Diameter of the button in pixels. The bell, badge, and digits are all fractions of it.",
      },
      {
        name: "color",
        type: '"red" | "orange" | "green" | "blue" | "violet"',
        default: '"red"',
        options: ["red", "orange", "green", "blue", "violet"],
        control: "swatch",
        optionColors: {
          red: "#FF3B30",
          orange: "#FF9500",
          green: "#34C759",
          blue: "#007AFF",
          violet: "#AF52DE",
        },
        description:
          "Badge color, from the Apple system palette. Each one swaps to its dark mode variant with the theme.",
      },
      {
        name: "asChild",
        type: "boolean",
        default: "false",
        description:
          "Uses your own child as the trigger instead of the built-in button, so the badge can sit on an avatar or a nav item. Your element should be round for the badge to line up, and the bell swing only runs on the built-in button.",
      },
      {
        name: "className",
        type: "string",
        description:
          "Extra classes merged onto the root element. Sizing is set inline from the size prop, so a width or height class here will not take effect.",
      },
    ],
    usage: `import { NotificationBell } from "@/components/ui/notification-bell"

export function Demo() {
  return <NotificationBell count={8} />
}

// or wrap it in your own menu trigger
<DropdownMenuTrigger asChild>
  <NotificationBell count={8} />
</DropdownMenuTrigger>`,
  },
  {
    name: "Step player",
    href: "/components/stepplayer",
    category: "display",
    registry: "step-player",
    description:
      "An iOS-style stepped progress track with a play, pause and replay control. The active step stretches into a bar that fills as it plays.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/step-player.tsx`,
    preview: "/componentdemos/stepplayer.mp4",
    dependencies: [
      {
        name: "motion",
        icon: createElement(MotionIcon, { className: "h-4 w-4" }),
      },
      { name: "flubber" },
    ],
    interaction:
      "Press play to start the sequence. The current step stretches into a bar and fills as it runs, then shrinks to a filled dot when it hands off to the next one. Press again to pause mid-fill; the play icon splits into the pause bars as it goes. At the end it fades into a replay arrow. Steps can be clicked to jump.",
    props: [
      {
        name: "steps",
        type: "number | StepPlayerStep[]",
        default: "4",
        description:
          "How many steps to show. Pass an array to give each one its own duration or label.",
      },
      {
        name: "value",
        type: "number",
        description:
          "Active step index, for controlled use. Leave it out and the component tracks its own index.",
      },
      {
        name: "defaultValue",
        type: "number",
        default: "0",
        description:
          "Step to start on when uncontrolled. Clamped to the last step.",
      },
      {
        name: "onValueChange",
        type: "(value: number) => void",
        description:
          "Fires when the step advances, wraps, or is clicked. Also fires on replay.",
      },
      {
        name: "playing",
        type: "boolean",
        description:
          "Play state, for controlled use. Leave it out to let the button drive it.",
      },
      {
        name: "defaultPlaying",
        type: "boolean",
        default: "false",
        description:
          "Whether the sequence starts running on mount when uncontrolled.",
      },
      {
        name: "onPlayingChange",
        type: "(playing: boolean) => void",
        description:
          "Fires when the button is pressed, and when the last step ends without loop.",
      },
      {
        name: "duration",
        type: "number",
        default: "4000",
        description:
          "Milliseconds each step runs for. A per-step duration overrides it; 0 stops the timer so you can drive the index yourself.",
      },
      {
        name: "loop",
        type: "boolean",
        default: "false",
        description:
          "Wraps back to the first step instead of stopping. The replay button never appears when this is on.",
      },
      {
        name: "onComplete",
        type: "() => void",
        description:
          "Fires when the last step finishes, on every pass when looping.",
      },
      {
        name: "size",
        type: "number",
        default: "48",
        description:
          "Height of the track and button in pixels. Every other dimension is a fixed ratio of it, so the dots, bar, gaps, padding, icon, and tap targets all scale from this one number.",
      },
      {
        name: "showControl",
        type: "boolean",
        default: "true",
        description:
          "Shows the round play button. Turn it off for a track on its own and drive it with the playing prop.",
      },
      {
        name: "controlPosition",
        type: '"left" | "right"',
        default: '"right"',
        options: ["left", "right"],
        description: "Which side of the track the button sits on.",
      },
      {
        name: "speeds",
        type: "number[]",
        default: "[1, 1.5, 2]",
        description:
          "Speeds the time label cycles through when pressed. Pass a single speed to pin it and turn the label back into plain text.",
      },
      {
        name: "onSpeedChange",
        type: "(speed: number) => void",
        description:
          "Called with the new speed each time the label is pressed.",
      },
      {
        name: "seekable",
        type: "boolean",
        default: "false",
        description:
          "Lets a step be clicked to jump to it. The dots keep a finger-sized tap target at every size.",
      },
      {
        name: "className",
        type: "string",
        description:
          "Extra classes merged onto the root element. It sizes itself from the size prop, so give it a width only if you want the track wider than its content.",
      },
    ],
    usage: `import { StepPlayer } from "@/components/ui/step-player"

export function Demo() {
  return <StepPlayer steps={5} duration={3000} />
}

// drive your own carousel off the index
<StepPlayer
  steps={slides.length}
  value={index}
  onValueChange={setIndex}
  loop
/>`,
  },
  // {
  //   name: "Family drawer",
  //   href: "/components/familydrawer",
  //   registry: "family drawer",
  //   description:
  //     "A bottom drawer with smooth, morphing transitions between stacked views, inspired by the Family app. Built on Vaul.",
  //   source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/family-drawer.tsx`,
  //   dependencies: [{ name: "motion" }, { name: "vaul" }],
  //   interaction: "Click the trigger to open the drawer and step between views.",
  //   usage: `import FamilyDrawer from "@/components/ui/family-drawer"

  // export function Demo() {
  //   return <FamilyDrawer />
  // }`,
  // },
  {
    name: "Grid Reveal",
    href: "/components/gridreveal",
    category: "ai",
    registry: "grid-reveal",
    description:
      "A loading state for AI images that turns into the real picture when it arrives.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/grid-reveal.tsx`,
    preview: "/componentdemos/imagegen.mp4",
    dependencies: [
      {
        name: "motion",
        icon: createElement(MotionIcon, { className: "h-4 w-4" }),
      },
    ],
    interaction:
      "Press Generate and the frame opens as four cells, then keeps splitting the biggest one in two until it becomes the picture. Busy parts of the image sharpen first, and a status pill sits in the bottom left until it lands. Honors prefers-reduced-motion by holding a still frame.",
    props: [
      {
        name: "src",
        type: "string | null",
        description:
          "Image to reveal. Keep it null while the image is generating, since the grid only runs while this is empty and a src that is already loaded makes the whole run flash by.",
      },
      {
        name: "alt",
        type: "string",
        description:
          "Describes the finished image for screen readers. The frame is hidden from assistive tech when omitted.",
      },
      {
        name: "progress",
        type: "number",
        description:
          "Position of the wait from 0 to 1, driving how far the grid has split. It holds at 0.72 until the image decodes, and the image landing is what finishes the reveal.",
      },
      {
        name: "aspect",
        type: "number",
        default: "1",
        description:
          "Width divided by height of the frame. The frame fills its parent's width, so constrain the parent to size it.",
      },
      {
        name: "caption",
        type: "string",
        description:
          "Optional status text, shown as a frosted pill in the bottom left of the frame and lit by a slow shimmer. Change it mid-run and the lines crossfade while the pill resizes to suit.",
      },
      {
        name: "estimatedDuration",
        type: "number",
        default: "6000",
        description:
          "Roughly how long the work takes, used to pace the grid when no progress is passed. Overrunning it is fine, the grid keeps creeping instead of stopping.",
      },
      {
        name: "onRevealComplete",
        type: "() => void",
        description: "Fires once the image has fully resolved.",
      },
      {
        name: "onError",
        type: "() => void",
        description:
          "Fires when the image fails to load. Without it a broken src leaves the grid waiting, so use it to show your own fallback.",
      },
      {
        name: "className",
        type: "string",
        description:
          'Extra classes merged onto the root element (data-slot="grid-reveal").',
      },
    ],
    usage: `"use client"

import { useState } from "react"
import GridReveal from "@/components/ui/grid-reveal"

export function Demo() {
  const [src, setSrc] = useState<string | null>(null)

  async function generate() {
    setSrc(null)                   // null is the waiting state, the grid runs while it is empty
    setSrc(await createImage())    // setting it resolves the grid into the picture
  }

  return (
    // the frame fills its parent, so give the parent a width
    <div className="w-64">
      <GridReveal src={src} alt="Generated image" caption="Creating image" />
      <button onClick={generate}>Generate</button>
    </div>
  )
}

// Passing a src that is already loaded skips the wait, so the run flashes by.
// Pass progress when your API reports it: <GridReveal src={src} progress={job.progress} />`,
  },
  {
    name: "Gooey nav",
    href: "/components/gooeynav",
    category: "navigation",
    registry: "gooey-nav",
    description:
      "A gooey navigation bar that separates the selected item from the group.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/gooey-nav.tsx`,
    preview: "/componentdemos/gooeynav.mp4",
    dependencies: [
      {
        name: "motion",
        icon: createElement(MotionIcon, { className: "h-4 w-4" }),
      },
    ],
    interaction:
      "Click an item to lift it out of the bar; the rest close back into one piece behind it.",
    props: [
      {
        name: "items",
        type: "(string | { label: string; href?: string; icon?: ReactNode })[]",
        required: true,
        description:
          "Nav entries. A string is a button, an object with href is a link, and icon renders before the label.",
      },
      {
        name: "value",
        type: "number",
        description:
          "Index of the selected item. Pass it to control the nav yourself; leave it out and the nav follows the url when the items have hrefs, and its own state otherwise.",
      },
      {
        name: "defaultValue",
        type: "number",
        default: "0",
        description:
          "Index the nav starts on when it is uncontrolled. Ignored once value is passed, and ignored when an item href matches the current url.",
      },
      {
        name: "onChange",
        type: "(index: number) => void",
        description: "Fires with the index of the item that was clicked.",
      },
      {
        name: "size",
        type: '"xs" | "sm" | "md" | "lg"',
        default: '"md"',
        options: ["xs", "sm", "md", "lg"],
        description:
          "Scale of the bar. Sets the label padding, text size and icon size, and picks the matching separation and radius so the shape stays in proportion. Use xs on phones, where it fits a 360px screen.",
      },
      {
        name: "activeColor",
        type: "string",
        default: '"#FCBE11"',
        description:
          "Fill of the selected tile. The unselected bar follows the theme instead, light grey on light and near black on dark.",
      },
      {
        name: "activeLabelColor",
        type: "string",
        default: '"#ffffff"',
        description:
          "Label color of the selected item. Set it when a light activeColor leaves white text unreadable.",
      },
      {
        name: "separation",
        type: "number",
        description:
          "Gap in pixels that opens on each side of the selected item, which is what pushes the rest of the bar aside. Defaults to the size: 14 (xs), 16 (sm), 20 (md), 24 (lg).",
      },
      {
        name: "radius",
        type: "number",
        description:
          "Corner radius of the tiles in pixels. Only the outer corners of the bar and the corners along an open gap use it; a closed seam sits at 0 so the tiles read as one shape. Defaults to the size: 8 (xs), 10 (sm), 12 (md), 14 (lg).",
      },
      {
        name: "className",
        type: "string",
        description:
          'Extra classes merged onto the root element (data-slot="gooey-nav"). The bar sizes to its content and never wraps, so add an overflow container here if it can outgrow its parent.',
      },
    ],
    usage: `"use client"

import { GooeyNav } from "@/components/ui/gooey-nav"

export function Demo() {
  return (
    // hrefs make it track the url on its own, no value needed
    <GooeyNav
      items={[
        { label: "Home", href: "/", icon: <HouseIcon /> },
        { label: "Changelog", href: "/changelog" },
        { label: "About", href: "/about" },
      ]}
    />
  )
}

// strings render buttons instead, for a segmented control:
// <GooeyNav items={["Day", "Week", "Month"]} onChange={setRange} />

// size is a single value, so step it down yourself on small screens:
// <GooeyNav items={items} size={useIsMobile() ? "xs" : "md"} />`,
  },
  {
    name: "Delete button",
    href: "/components/deletebutton",
    category: "inputs",
    registry: "delete-button",
    description:
      "A delete button that asks for confirmation in place, no dialog needed.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/delete-button.tsx`,
    preview: "/componentdemos/deletbutton.mp4",
    dependencies: [
      {
        name: "motion",
        icon: createElement(MotionIcon, { className: "h-4 w-4" }),
      },
    ],
    interaction:
      "Click the bin to lift its lid open. A panel slides out with a check to confirm and a cross to back out. Escape backs out too. Confirming draws a check where the bin was, backing out settles the bin in place.",
    props: [
      {
        name: "onConfirm",
        type: "() => void",
        description: "Called when the check is pressed.",
      },
      {
        name: "onCancel",
        type: "() => void",
        description:
          "Called when the panel closes without deleting, from the cross, the bin, or Escape.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes merged onto the root element.",
      },
    ],
    usage: `"use client"

import { DeleteButton } from "@/components/ui/delete-button"

export function Demo() {
  return <DeleteButton onConfirm={() => remove(id)} />
}`,
  },
  {
    name: "Animated counter",
    href: "/components/animatedcounter",
    category: "display",
    registry: "animated-counter",
    description:
      "A number that counts to its new value on a wheel of digits, like an odometer.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/animated-counter.tsx`,
    preview: "/componentdemos/animatednumbers.mp4",
    dependencies: [
      {
        name: "motion",
        icon: createElement(MotionIcon, { className: "h-4 w-4" }),
      },
    ],
    interaction:
      "Digits roll up as the number grows and back down as it shrinks, fading in and out at the top and bottom of each window rather than being cut off. A number that keeps changing spins instead of stuttering. The width always matches the number: a place that is gained slides in, one that is lost fades out while the rest close up, and the separators glide along with them.",
    props: [
      {
        name: "value",
        type: "number",
        required: true,
        description:
          "The number to show. Each change animates from whatever is on screen, so it can be updated as often as you like.",
      },
      {
        name: "decimals",
        type: "number",
        default: "0",
        description:
          "How many decimal places to keep, up to 15. The value is rounded to that precision, so the wheels always land on a whole digit.",
      },
      {
        name: "duration",
        type: "number",
        default: "0.6",
        description:
          "Roughly how many seconds a digit takes to settle on its new face. Lower it when the value updates continuously, so the wheels stay close to the number.",
      },
      {
        name: "padStart",
        type: "number",
        default: "1",
        description:
          "Fewest whole digits to show, up to 24, padded with leading zeros. Use it to hold the width steady when the number crosses a power of ten.",
      },
      {
        name: "separator",
        type: "string",
        default: '","',
        description:
          "Character placed every three whole digits. Pass an empty string to group nothing.",
      },
      {
        name: "decimalSeparator",
        type: "string",
        default: '"."',
        description: "Character between the whole and decimal digits.",
      },
      {
        name: "grouping",
        type: '"western" | "indian"',
        default: '"western"',
        options: ["western", "indian"],
        description:
          "Where the separators land. Western groups every three digits, 1,234,567. Indian groups the last three then pairs, 12,34,567.",
      },
      {
        name: "prefix",
        type: "ReactNode",
        description:
          "Rendered before the number, for a currency mark or an icon. It sits outside the wheels and never animates.",
      },
      {
        name: "suffix",
        type: "ReactNode",
        description: "Rendered after the number, for a unit or a percent sign.",
      },
      {
        name: "className",
        type: "string",
        description:
          'Extra classes merged onto the root element (data-slot="animated-counter"). Size, color, font and weight are all inherited, so style it like text. The digit columns carry data-slot="animated-counter-digit" and the separators data-slot="animated-counter-mark", for reaching either from the root.',
      },
    ],
    usage: `"use client"

import { AnimatedCounter } from "@/components/ui/animated-counter"

export function Revenue({ total }: { total: number }) {
  return <AnimatedCounter value={total} className="text-60 font-medium" />
}

// money: two decimals and a currency mark that stays put
// <AnimatedCounter value={total} decimals={2} prefix={<span>₹</span>} grouping="indian" />

// fixed width, so a timer never shifts as it rolls over
// <AnimatedCounter value={seconds} padStart={4} separator="" />`,
  },
  {
    name: "Matrix orb",
    href: "/components/matrixorb",
    category: "ai",
    registry: "matrix-orb",
    description:
      "A dot-matrix orb that animates through idle, listening and thinking states.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/matrix-orb.tsx`,
    preview: "/componentdemos/matrixorb.mp4",
    interaction:
      "Use the controls to switch the orb between its idle, listening and thinking states.",
    props: [
      {
        name: "state",
        type: '"idle" | "listening" | "thinking"',
        default: '"idle"',
        options: ["idle", "listening", "thinking"],
        description: "Which animation the orb plays.",
      },
      {
        name: "level",
        type: "number",
        description:
          "How far the orb blooms, 0 to 1. Falls back to a built-in envelope.",
      },
      {
        name: "size",
        type: "number",
        default: "240",
        description: "Diameter of the orb in pixels.",
      },
      {
        name: "color",
        type: "string",
        default: '"#FCBE11"',
        description: "Any CSS color for the dots.",
      },
      {
        name: "dots",
        type: "number",
        default: "11",
        description: "How many dots across the grid.",
      },
      {
        name: "labels",
        type: "Partial<Record<MatrixOrbState, string>>",
        description: "Caption under the orb, per state.",
      },
      {
        name: "className",
        type: "string",
        description:
          'Extra classes merged onto the root element (data-slot="matrix-orb").',
      },
    ],
    usage: `"use client"

import { useState } from "react"
import MatrixOrb, { type MatrixOrbState } from "@/components/ui/matrix-orb"

export function Demo() {
  const [state, setState] = useState<MatrixOrbState>("idle")

  return (
    <MatrixOrb
      state={state}
      onClick={() => setState(state === "idle" ? "listening" : "idle")}
      className="cursor-pointer"
    />
  )
}

// drive the bloom yourself with any value from 0 to 1
// <MatrixOrb state="listening" level={level} />`,
  },
  {
    name: "Task list",
    href: "/components/tasklist",
    category: "inputs",
    registry: "task-list",
    description:
      "A checklist that strikes out completed tasks and moves them to the bottom of the list.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/task-list.tsx`,
    preview: "/componentdemos/tasklist.mp4",
    dependencies: [
      {
        name: "motion",
        icon: createElement(MotionIcon, { className: "h-4 w-4" }),
      },
    ],
    interaction: "Click a row to toggle it.",
    props: [
      {
        name: "tasks",
        type: "Task[]",
        description:
          "The rows to show, each one an id, a label, and an optional done flag. Pass this to drive the list yourself.",
      },
      {
        name: "defaultTasks",
        type: "Task[]",
        default: "[]",
        description:
          "The rows to start with when you are not driving the list. The list tracks which ones are done on its own.",
      },
      {
        name: "onTasksChange",
        type: "(tasks: Task[]) => void",
        description:
          "Called with the full list every time a row is ticked or unticked.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        default: '"md"',
        options: ["sm", "md", "lg"],
        description:
          "Row size. Text, circle, padding and radius all scale together, and the circle always matches one line of the label.",
      },
      {
        name: "accent",
        type: "string",
        default: '"#FF5F2E"',
        description:
          "Any CSS color for the filled circle and the focus ring. The strike and the faded text stay grey.",
      },
      {
        name: "onSettled",
        type: "() => void",
        description:
          "On TaskItem only. Fires once a row has finished ticking, which is how TaskList knows when to move it down.",
      },
      {
        name: "className",
        type: "string",
        description:
          'Extra classes merged onto the root element (data-slot="task-list").',
      },
    ],
    usage: `"use client"

import { TaskList } from "@/components/ui/task-list"

export function Demo() {
  return (
    <TaskList
      defaultTasks={[
        { id: "ship", label: "Ship a new component to the registry", done: true },
        { id: "preview", label: "Record a preview for the gallery" },
        { id: "star", label: "Star WorldStreet" },
      ]}
    />
  )
}

// one row on its own, no list around it
// <TaskItem label="Star WorldStreet" size="sm" onCheckedChange={setDone} />`,
  },
  {
    name: "Voice note",
    href: "/components/voicenote",
    category: "display",
    registry: "voice-note",
    description:
      "A voice message bar with a scrubbable waveform and a play control.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/voice-note.tsx`,
    preview: "/componentdemos/voicenote.mp4",
    dependencies: [
      {
        name: "motion",
        icon: createElement(MotionIcon, { className: "h-4 w-4" }),
      },
    ],
    interaction:
      "Press play to start. The play triangle splits into the pause bars, the waveform fills from the left, and soft lights circle the inside edge of the bar. Pause and they wind down to a stop. Drag across the waveform to scrub, or focus it and use the arrow keys. Press the time to change playback speed.",
    props: [
      {
        name: "src",
        type: "string",
        description:
          "URL of the audio file to play. Without it the bar runs on a timer, which is what the demo above does.",
      },
      {
        name: "duration",
        type: "number",
        default: "53",
        description:
          "Length of the clip in seconds. Ignored once a real file reports its own duration.",
      },
      {
        name: "waveform",
        type: "number[]",
        description:
          "Bar heights from 0 to 1. Leave it out and the bars are generated from the seed.",
      },
      {
        name: "bars",
        type: "number",
        default: "40",
        description:
          "How many bars to generate. They share the width evenly, so more bars means thinner bars.",
      },
      {
        name: "seed",
        type: "number",
        default: "7",
        description:
          "Picks which generated waveform you get. The same seed always draws the same bars.",
      },
      {
        name: "playing",
        type: "boolean",
        description:
          "Drives playback yourself. Leave it out and the bar tracks its own state.",
      },
      {
        name: "defaultPlaying",
        type: "boolean",
        default: "false",
        description:
          "Whether the bar starts playing when you are not driving it.",
      },
      {
        name: "onPlayingChange",
        type: "(playing: boolean) => void",
        description: "Called whenever playback starts or stops.",
      },
      {
        name: "onEnded",
        type: "() => void",
        description:
          "Called when the clip reaches the end, just after the bar rewinds to the start.",
      },
      {
        name: "accent",
        type: "string",
        default: '"#FCBE11"',
        options: ["#FCBE11", "#1A73F2", "#4ADE80"],
        control: "swatch",
        optionColors: {
          "#FCBE11": "#FCBE11",
          "#1A73F2": "#1A73F2",
          "#4ADE80": "#4ADE80",
        },
        description:
          "Any hex color for the light behind the bar. The waveform itself stays neutral.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        default: '"md"',
        options: ["sm", "md", "lg"],
        description:
          "Bar size. Height, control, bar width and text all scale together.",
      },
      {
        name: "speeds",
        type: "number[]",
        default: "[1, 1.5, 2]",
        description:
          "Speeds the time label cycles through when pressed. Pass a single speed to pin it and turn the label back into plain text.",
      },
      {
        name: "onSpeedChange",
        type: "(speed: number) => void",
        description:
          "Called with the new speed each time the label is pressed.",
      },
      {
        name: "seekable",
        type: "boolean",
        default: "true",
        description:
          "Whether the waveform can be scrubbed. The arrow keys move 5 seconds at a time, Home and End jump to the ends. Off removes both the pointer and the keyboard seeking.",
      },
      {
        name: "className",
        type: "string",
        description:
          'Extra classes merged onto the root element (data-slot="voice-note"). Set the width here.',
      },
      {
        name: "children",
        type: "ReactNode",
        description:
          "On VoiceNoteGroup only. Wrap several bars in it and starting one stops the rest, the way a chat thread behaves.",
      },
    ],
    usage: `"use client"

import { VoiceNote } from "@/components/ui/voice-note"

export function Demo() {
  return <VoiceNote src="/audio/note.mp3" className="w-88" />
}

// no file yet: pass a length and it runs on a timer
// <VoiceNote duration={53} accent="#2563EB" />

// wrap a thread in VoiceNoteGroup and starting one stops the rest
// <VoiceNoteGroup>
//   <VoiceNote src="/audio/first.mp3" />
//   <VoiceNote src="/audio/second.mp3" />
// </VoiceNoteGroup>`,
  },
  {
    name: "FAQ",
    href: "/components/faq",
    category: "display",
    registry: "faq",
    description:
      "An FAQ styled as a message thread, with each answer sent as a reply bubble.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/faq.tsx`,
    preview: "/componentdemos/faqcomponent.mp4",
    dependencies: [
      {
        name: "motion",
        icon: createElement(MotionIcon, { className: "h-4 w-4" }),
      },
    ],
    interaction:
      "Click a question to open its answer, and click it again to close it. Arrow keys move between questions.",
    props: [
      {
        name: "items",
        type: "FaqItem[]",
        required: true,
        description:
          "The questions, each one an id, a question, and an answer.",
      },
      {
        name: "value",
        type: "string | null",
        description:
          "Id of the open question. Pass this to control which one is open.",
      },
      {
        name: "defaultValue",
        type: "string | null",
        default: "null",
        description: "Id of the question open on first render.",
      },
      {
        name: "onValueChange",
        type: "(value: string | null) => void",
        description:
          "Called with the open id, or null, every time a question opens or closes.",
      },
      {
        name: "accent",
        type: "string",
        default: '"#FCBE11"',
        description: "Any CSS color for the answer bubbles.",
      },
      {
        name: "avatar",
        type: "ReactNode",
        default: "WorldStreet logo",
        description:
          "Your logo or image, shown in a circle beside each answer. Pass null to hide it.",
      },
      {
        name: "className",
        type: "string",
        description:
          'Extra classes merged onto the root element (data-slot="faq").',
      },
    ],
    usage: `"use client"

import { Faq } from "@/components/ui/faq"

export function Demo() {
  return (
    <Faq
      items={[
        {
          id: "free",
          question: "Is it free?",
          answer: "Yes, for personal and commercial projects.",
        },
        {
          id: "install",
          question: "How do I install a component?",
          answer: "Add it with the shadcn CLI.",
        },
      ]}
    />
  )
}`,
  },
  {
    name: "Web Search",
    href: "/components/websearch",
    category: "ai",
    isNew: true,
    registry: "web-search",
    description:
      "The sources behind an AI answer, shown as a search pill, source cards, a streaming answer, and inline citations.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/web-search.tsx`,
    preview: "/componentdemos/websearch.mp4",
    dependencies: [
      {
        name: "motion",
        icon: createElement(MotionIcon, { className: "h-4 w-4" }),
      },
    ],
    interaction:
      "Press Replay to watch a search run and the answer type itself out. Hover the favicons to fan them out, and hover a citation to preview its source.",
    props: [
      {
        name: "sources",
        type: "WebSource[]",
        required: true,
        description:
          "The results, each an id, a title, and a url, plus an optional snippet and favicon. Without a favicon, a colored letter stands in.",
      },
      {
        name: "status",
        type: '"searching" | "done"',
        default: '"done"',
        options: ["searching", "done"],
        description:
          "Searching shimmers the label and holds empty slots for results still on the way.",
      },
      {
        name: "query",
        type: "string",
        description: "Shown in the label while searching.",
      },
      {
        name: "label",
        type: "string",
        description:
          'Replaces the label. By default it reads "Searching the web", then "Searched 6 sites".',
      },
      {
        name: "progress",
        type: "number",
        description:
          "How far the search is, 0 to 1, drawn as the ring around the globe. Leave it out and the ring fills a step with each source.",
      },
      {
        name: "linked",
        type: "boolean",
        default: "true",
        description:
          "Whether cards and citations open their source in a new tab. Turn it off to keep visitors on the page; the previews still work.",
      },
      {
        name: "open",
        type: "boolean",
        description:
          "Pass this to control whether the cards show. Pair it with onOpenChange.",
      },
      {
        name: "defaultOpen",
        type: "boolean",
        default: "true",
        description: "Whether the cards show on first render.",
      },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        description: "Called each time the cards show or hide.",
      },
      {
        name: "play",
        type: "boolean",
        default: "true",
        description:
          "On WebSearchAnswer only. Starts typing the answer. Paragraphs, lists, and bold text are typed into; citations land whole. Children that grow later are typed in as they arrive.",
      },
      {
        name: "speed",
        type: "number",
        default: "80",
        description:
          "On WebSearchAnswer only. Average characters per second. A long backlog types faster so a live stream never falls behind.",
      },
      {
        name: "onComplete",
        type: "() => void",
        description:
          "On WebSearchAnswer only. Called once the last character is typed.",
      },
      {
        name: "source",
        type: "WebSource",
        description:
          "On WebSearchCitation only. The source the inline chip links to and previews.",
      },
      {
        name: "index",
        type: "number",
        description:
          "On WebSearchCitation only. A number shown after the site name, for numbered references.",
      },
      {
        name: "className",
        type: "string",
        description:
          'Extra classes merged onto the root element (data-slot="web-search", with data-status). The width defaults to 560px.',
      },
    ],
    usage: `"use client"

import {
  WebSearch,
  WebSearchAnswer,
  WebSearchCitation,
} from "@/components/ui/web-search"

const sources = [
  {
    id: "mdn",
    title: "prefers-reduced-motion",
    url: "https://developer.mozilla.org/docs/Web/CSS/@media/prefers-reduced-motion",
    snippet: "Detects if the user asked for less motion.",
  },
]

export function Answer() {
  return (
    <div>
      <WebSearch sources={sources} />
      <WebSearchAnswer>
        Turn animations off when the user asks for less motion{" "}
        <WebSearchCitation source={sources[0]} />.
      </WebSearchAnswer>
    </div>
  )
}

// while results stream in, pass status="searching" and grow the array`,
  },
  {
    name: "Inline AI Status",
    href: "/components/aistatus",
    category: "ai",
    registry: "ai-status",
    description:
      "An inline status that shows what an AI is doing, from thinking and researching to writing and done.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/ai-status.tsx`,
    preview: "/componentdemos/aistatus.mp4",
    dependencies: [
      {
        name: "motion",
        icon: createElement(MotionIcon, { className: "h-4 w-4" }),
      },
      { name: "react-use-measure" },
    ],
    interaction:
      "Press Replay to watch a reply go from thinking to done. Each state brings its own animated icon and a shimmering label, and the answer appears once it finishes.",
    props: [
      {
        name: "state",
        type: '"thinking" | "researching" | "analyzing" | "writing" | "done" | "error" | string',
        default: '"thinking"',
        description: "A built-in state or any key from states.",
      },
      {
        name: "states",
        type: "Record<string, { label?: string | ((elapsed?: string) => string); icon?: ReactNode; active?: boolean }>",
        description:
          "Adds custom states or overrides built-in ones, each with a label, icon, and active flag.",
      },
      {
        name: "label",
        type: "string",
        description: "Replaces the text for the current state.",
      },
      {
        name: "icon",
        type: "ReactNode",
        description: "Replaces the icon for the current state.",
      },
      {
        name: "detail",
        type: "string",
        description: 'Muted text after the label, like "12 sources".',
      },
      {
        name: "favicon",
        type: "string | ReactNode",
        description:
          "A small logo before the detail, as an image url or element.",
      },
      {
        name: "timer",
        type: "boolean",
        default: "true",
        description: "Shows how many seconds the run has taken.",
      },
      {
        name: "elapsed",
        type: "number",
        description: "Seconds to show instead of the built-in count.",
      },
      {
        name: "shimmer",
        type: "boolean",
        description: "Forces the label shimmer on or off.",
      },
      {
        name: "className",
        type: "string",
        description:
          'Extra classes merged onto the root element (data-slot="ai-status").',
      },
    ],
    usage: `"use client"

import { AiStatus, AiStatusIcon } from "@/components/ui/ai-status"

export function Status({ step }: { step: string }) {
  return (
    <AiStatus
      state={step}
      detail="12 sources"
      states={{
        // a custom state that reuses a built-in icon
        browsing: { label: "Browsing", icon: <AiStatusIcon state="researching" /> },
        // a custom state with your own svg
        coding: {
          label: "Writing code",
          icon: (
            <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M8 6l-6 6 6 6M16 6l6 6-6 6" />
            </svg>
          ),
        },
        // override a built-in label
        done: { label: (time) => (time ? \`Answered in \${time}\` : "Answered"), active: false },
      }}
    />
  )
}`,
  },
  {
    name: "AI Prompt Box",
    href: "/components/promptbox",
    category: "ai",
    isNew: true,
    registry: "prompt-box",
    description:
      "A chat input where how long you hold send sets how hard the AI thinks.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/prompt-box.tsx`,
    preview: "/componentdemos/promptbox.mp4",
    dependencies: [
      {
        name: "motion",
        icon: createElement(MotionIcon, { className: "h-4 w-4" }),
      },
    ],
    interaction:
      "Type a prompt and tap send or press Enter to send it. Hold either one instead to charge it: the button fills with color and the bars light up as it climbs from Quick to Think to Think deeply. Letting go sends at that level. Press Escape or drag off the button to cancel a charge. When you send, the words rise out of the box.",
    props: [
      {
        name: "onSubmit",
        type: "(prompt: string, effort: PromptEffort) => void",
        description:
          "Called on send with the trimmed prompt and the effort it was charged to. A tap sends at the first effort.",
      },
      {
        name: "efforts",
        type: "PromptEffort[]",
        default: "Quick, Think, Think deeply",
        description:
          "The levels a hold climbs through, each an id, a label, and an optional hex color. Each level takes 650ms; pass one level to turn charging off.",
      },
      {
        name: "status",
        type: '"idle" | "streaming"',
        default: '"idle"',
        options: ["idle", "streaming"],
        description:
          "Streaming turns the send button into a stop button, ringed in the color of the effort it was sent at. You can still type, but sending waits until it is idle.",
      },
      {
        name: "onStop",
        type: "() => void",
        description: "Called when the stop button is pressed while streaming.",
      },
      {
        name: "placeholder",
        type: "string | string[]",
        default: '"Ask anything"',
        description:
          "Pass an array to rotate through them every 3.2 seconds while the box is empty.",
      },
      {
        name: "hint",
        type: "ReactNode",
        default: '"Hold to think harder"',
        description:
          "Shown next to the send button once there is text. Pass null to hide it.",
      },
      {
        name: "actions",
        type: "ReactNode",
        description:
          "Buttons for the left side of the bottom row, like attach or web search.",
      },
      {
        name: "value",
        type: "string",
        description:
          "Pass this to control the text. Pair it with onValueChange.",
      },
      {
        name: "defaultValue",
        type: "string",
        default: '""',
        description: "The text on first render.",
      },
      {
        name: "onValueChange",
        type: "(value: string) => void",
        description: "Called with the new text on every edit, and with an empty string after a send.",
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description: "Dims the box and blocks typing and sending.",
      },
      {
        name: "inputRef",
        type: "Ref<HTMLTextAreaElement>",
        description:
          "A ref to the textarea, for focusing it after a send or on page load.",
      },
      {
        name: "inputProps",
        type: "TextareaHTMLAttributes",
        description:
          "Extra props for the textarea, like name, id, autoFocus, or maxLength. Its key and blur handlers run before the box's own; call preventDefault in onKeyDown to stop Enter from sending.",
      },
      {
        name: "className",
        type: "string",
        description:
          'Extra classes merged onto the root element (data-slot="prompt-box", with data-status). The width defaults to 560px, and the text grows to 192px before it scrolls.',
      },
    ],
    usage: `"use client"

import { useState } from "react"
import { PromptBox, type PromptBoxStatus } from "@/components/ui/prompt-box"

export function Chat() {
  const [status, setStatus] = useState<PromptBoxStatus>("idle")

  return (
    <PromptBox
      status={status}
      placeholder={["Ask anything", "Plan a weekend in Kyoto"]}
      onSubmit={async (prompt, effort) => {
        setStatus("streaming")
        // effort.id is "quick", "think", or "deep"
        await sendToModel(prompt, effort.id)
        setStatus("idle")
      }}
      onStop={() => setStatus("idle")}
    />
  )
}`,
  },
  {
    name: "Streaming Response",
    href: "/components/streamingresponse",
    category: "ai",
    isNew: true,
    registry: "streaming-response",
    description:
      "An AI reply that develops into focus word by word, with markdown, a quiet caret, and a reply bar.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/streaming-response.tsx`,
    preview: "/componentdemos/streamingresponse.mp4",
    dependencies: [
      {
        name: "motion",
        icon: createElement(MotionIcon, { className: "h-4 w-4" }),
      },
      { name: "@worldstreet/icons" },
    ],
    interaction:
      "Press Replay to watch the answer arrive. Words arrive in small uneven bursts like a real model, pausing briefly at commas and full stops, and each burst sharpens out of a soft blur behind a small dot that glides along the line. Bold, code, lists, and links are formatted the moment they appear, never as raw symbols. Press Stop to cut it off. Once it finishes, copy it, retry it, or rate it.",
    props: [
      {
        name: "text",
        type: "string",
        required: true,
        description:
          "Everything received so far. Pass the growing string as it streams; markdown is supported.",
      },
      {
        name: "status",
        type: '"streaming" | "done" | "stopped"',
        default: '"done"',
        options: ["streaming", "done", "stopped"],
        description:
          "Streaming reveals text as it arrives. Done finishes revealing what is left. Stopped freezes on what was shown.",
      },
      {
        name: "speed",
        type: "number",
        default: "8",
        description:
          "Average words per second once caught up. It speeds up while behind, so bursts never pile up.",
      },
      {
        name: "ink",
        type: "string",
        description:
          "An optional color new words land in before they settle to the text color, also used for the dot. Unset, everything stays monochrome.",
      },
      {
        name: "actions",
        type: "boolean",
        default: "true",
        description: "Shows copy and rating buttons once the reply settles.",
      },
      {
        name: "onRetry",
        type: "() => void",
        description: "Adds a retry button that calls this.",
      },
      {
        name: "onFeedback",
        type: '(feedback: "up" | "down" | null) => void',
        description:
          "Called when a thumb is pressed, with null when it is pressed again to clear it.",
      },
      {
        name: "defaultFeedback",
        type: '"up" | "down" | null',
        default: "null",
        description: "The rating to show on first render, like one saved earlier.",
      },
      {
        name: "onCopy",
        type: "(text: string) => void",
        description:
          "Called with the copied text. After a stop, only the part that was shown is copied.",
      },
      {
        name: "className",
        type: "string",
        description:
          'Extra classes merged onto the root element (data-slot="streaming-response", with data-status). Font and color come from the parent.',
      },
    ],
    usage: `"use client"

import { StreamingResponse } from "@/components/ui/streaming-response"

export function Reply({ text, done, onRetry }: { text: string; done: boolean; onRetry: () => void }) {
  return (
    <StreamingResponse
      // text grows as tokens arrive, like useChat's message content
      text={text}
      status={done ? "done" : "streaming"}
      onRetry={onRetry}
      onFeedback={(rating) => console.log(rating)}
    />
  )
}`,
  },
  {
    name: "Model Picker",
    href: "/components/modelpicker",
    category: "ai",
    isNew: true,
    registry: "model-picker",
    description:
      "A model switcher for AI chat inputs that unfolds out of its own pill into a searchable list.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/model-picker.tsx`,
    preview: "/componentdemos/modelpicker.mp4",
    dependencies: [
      {
        name: "motion",
        icon: createElement(MotionIcon, { className: "h-4 w-4" }),
      },
      { name: "@worldstreet/icons" },
    ],
    interaction:
      "Click the pill and the list unfolds around it, with the current model staying exactly where the pill was. Hover or use the arrow keys and a soft highlight slides along, while the footer shows what that model is good at. Type to filter. Pick one and the list folds away around it, carrying that row down into the pill. Escape or a click outside folds it back onto the current model.",
    props: [
      {
        name: "models",
        type: "PickerModel[]",
        required: true,
        description:
          "The models to list, in order. Each has an id and name, plus an optional provider to group by, icon, description, and speed and intelligence from 1 to 5.",
      },
      {
        name: "value",
        type: "string",
        description: "The selected model id, for controlled use.",
      },
      {
        name: "defaultValue",
        type: "string",
        description: "The model selected on first render. Defaults to the first model.",
      },
      {
        name: "onChange",
        type: "(id: string) => void",
        description: "Called with the new id when a different model is picked.",
      },
      {
        name: "searchable",
        type: "boolean",
        default: "true",
        description: "Shows a search field at the top of the list.",
      },
      {
        name: "className",
        type: "string",
        description:
          'Extra classes merged onto the root element (data-slot="model-picker").',
      },
    ],
    usage: `"use client"

import { useState } from "react"
import { ModelPicker, type PickerModel } from "@/components/ui/model-picker"

const models: PickerModel[] = [
  { id: "opus", name: "Claude Opus 5.5", provider: "Anthropic", description: "Most capable", speed: 2, intelligence: 5 },
  { id: "sonnet", name: "Claude Sonnet 5.5", provider: "Anthropic", description: "Smart and quick", speed: 4, intelligence: 4 },
  { id: "haiku", name: "Claude Haiku 5.5", provider: "Anthropic", description: "Fastest", speed: 5, intelligence: 3 },
]

export function Toolbar() {
  const [model, setModel] = useState("opus")
  return <ModelPicker models={models} value={model} onChange={setModel} />
}`,
  },
  {
    name: "Button",
    href: "/components/button",
    category: "core",
    isNew: true,
    registry: "button",
    description:
      "A button for actions, in brand, inverse, secondary, outline, ghost, glass, destructive and link styles.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/button.tsx`,
    dependencies: [{ name: "radix-ui" }, { name: "class-variance-authority" }],
    interaction:
      "Click or press Enter or Space to run the action. Hover darkens the fill. Disabled buttons fade out and ignore the pointer.",
    props: [
      {
        name: "variant",
        type: '"default" | "inverse" | "secondary" | "outline" | "ghost" | "glass" | "destructive" | "link"',
        default: '"default"',
        options: ["default", "inverse", "secondary", "outline", "ghost", "glass", "destructive", "link"],
        description:
          "Visual style. default is the gold primary action; use one per view. inverse is the neutral accent (near white on dark, near black on light) for actions that should not be gold. glass is liquid glass, for actions floating over photos, video or scrolling content.",
      },
      {
        name: "size",
        type: '"xs" | "sm" | "default" | "lg" | "icon-xs" | "icon-sm" | "icon" | "icon-lg"',
        default: '"default"',
        options: ["xs", "sm", "default", "lg", "icon-xs", "icon-sm", "icon", "icon-lg"],
        description:
          "Height from 24 to 48px. The icon sizes are square, for a button with only an icon.",
      },
      {
        name: "asChild",
        type: "boolean",
        default: "false",
        description:
          "Renders your child element, like a link, with the button styles instead of a button.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes merged onto the button.",
      },
    ],
    usage: `import { Button } from "@/components/ui/button"

export function Demo() {
  return <Button>Add money</Button>
}

// as a link
<Button asChild variant="outline">
  <a href="/statements">Statements</a>
</Button>`,
    credits: ["Restyled from shadcn/ui"],
  },
  {
    name: "Area Chart",
    href: "/components/areachart",
    category: "core",
    isNew: true,
    registry: "area-chart",
    description: "A filled line chart that shows how values change over time, one area per category.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/area-chart.tsx`,
    dependencies: [{ name: "recharts" }, { name: "@worldstreet/icons" }],
    interaction:
      "Hover or focus the chart to read every category at that point in a tooltip. Click a legend item to focus one category, and click again to bring the others back. Stacked and percent types add the categories together.",
    props: [
      {
        name: "data",
        type: "Record<string, any>[]",
        description: "One object per point on the horizontal axis. Required.",
      },
      {
        name: "index",
        type: "string",
        description: "The key in each data object that holds the horizontal axis value. Required.",
      },
      {
        name: "categories",
        type: "string[]",
        description: "The keys to plot, one area each. Required.",
      },
      {
        name: "colors",
        type: "AvailableChartColorsKeys[]",
        default: "chart-1 to chart-6",
        description: "Chart color tokens, in the order of categories.",
      },
      {
        name: "type",
        type: "\"default\" | \"stacked\" | \"percent\"",
        default: "\"default\"",
        description: "stacked adds the areas together; percent shows each as a share of the total.",
      },
      {
        name: "fill",
        type: "\"gradient\" | \"solid\" | \"none\"",
        default: "\"gradient\"",
        description: "How the area under each line is painted.",
      },
      {
        name: "valueFormatter",
        type: "(value: number) => string",
        description: "Formats values on the axis and in the tooltip.",
      },
      {
        name: "showLegend",
        type: "boolean",
        default: "true",
        description: "Shows the legend above the chart.",
      },
      {
        name: "showTooltip",
        type: "boolean",
        default: "true",
        description: "Shows the tooltip on hover.",
      },
      {
        name: "onValueChange",
        type: "(value) => void",
        description: "Makes points and legend items clickable and reports the choice.",
      },
    ],
    usage: `import { AreaChart } from "@/components/ui/area-chart"

const data = [
  { month: "Jan", Deposits: 2890 },
  { month: "Feb", Deposits: 2756 },
]

export function Demo() {
  return (
    <AreaChart
      className="h-72"
      data={data}
      index="month"
      categories={["Deposits"]}
    />
  )
}`,
    credits: ["Adapted from Tremor Raw (Apache-2.0)"],
  },
  {
    name: "Bar Chart",
    href: "/components/barchart",
    category: "core",
    isNew: true,
    registry: "bar-chart",
    description: "A chart of bars that compares values across categories, vertical or horizontal.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/bar-chart.tsx`,
    dependencies: [{ name: "recharts" }, { name: "@worldstreet/icons" }],
    interaction:
      "Hover or focus a bar to read its values in a tooltip. Click a legend item to focus one category. Bars sit side by side, stack, or fill to 100 percent, and can lie horizontally.",
    props: [
      {
        name: "data",
        type: "Record<string, any>[]",
        description: "One object per group of bars. Required.",
      },
      {
        name: "index",
        type: "string",
        description: "The key in each data object that names the group. Required.",
      },
      {
        name: "categories",
        type: "string[]",
        description: "The keys to plot, one bar each. Required.",
      },
      {
        name: "colors",
        type: "AvailableChartColorsKeys[]",
        default: "chart-1 to chart-6",
        description: "Chart color tokens, in the order of categories.",
      },
      {
        name: "type",
        type: "\"default\" | \"stacked\" | \"percent\"",
        default: "\"default\"",
        description: "stacked puts bars on top of each other; percent shows each as a share of the total.",
      },
      {
        name: "layout",
        type: "\"vertical\" | \"horizontal\"",
        default: "\"horizontal\"",
        description: "Which way the bars run.",
      },
      {
        name: "valueFormatter",
        type: "(value: number) => string",
        description: "Formats values on the axis and in the tooltip.",
      },
      {
        name: "showLegend",
        type: "boolean",
        default: "true",
        description: "Shows the legend above the chart.",
      },
      {
        name: "onValueChange",
        type: "(value) => void",
        description: "Makes bars and legend items clickable and reports the choice.",
      },
    ],
    usage: `import { BarChart } from "@/components/ui/bar-chart"

const data = [
  { month: "Jan", Deposits: 2890 },
  { month: "Feb", Deposits: 2756 },
]

export function Demo() {
  return (
    <BarChart
      className="h-72"
      data={data}
      index="month"
      categories={["Deposits"]}
    />
  )
}`,
    credits: ["Adapted from Tremor Raw (Apache-2.0)"],
  },
  {
    name: "Line Chart",
    href: "/components/linechart",
    category: "core",
    isNew: true,
    registry: "line-chart",
    description: "A chart of lines that tracks how values change over time, one line per category.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/line-chart.tsx`,
    dependencies: [{ name: "recharts" }, { name: "@worldstreet/icons" }],
    interaction:
      "Hover or focus the chart to read every category at that point in a tooltip. Click a legend item to focus one line. Missing values leave a gap unless you connect them.",
    props: [
      {
        name: "data",
        type: "Record<string, any>[]",
        description: "One object per point on the horizontal axis. Required.",
      },
      {
        name: "index",
        type: "string",
        description: "The key in each data object that holds the horizontal axis value. Required.",
      },
      {
        name: "categories",
        type: "string[]",
        description: "The keys to plot, one line each. Required.",
      },
      {
        name: "colors",
        type: "AvailableChartColorsKeys[]",
        default: "chart-1 to chart-6",
        description: "Chart color tokens, in the order of categories.",
      },
      {
        name: "connectNulls",
        type: "boolean",
        default: "false",
        description: "Draws the line across points that have no value.",
      },
      {
        name: "valueFormatter",
        type: "(value: number) => string",
        description: "Formats values on the axis and in the tooltip.",
      },
      {
        name: "showLegend",
        type: "boolean",
        default: "true",
        description: "Shows the legend above the chart.",
      },
      {
        name: "onValueChange",
        type: "(value) => void",
        description: "Makes points and legend items clickable and reports the choice.",
      },
    ],
    usage: `import { LineChart } from "@/components/ui/line-chart"

const data = [
  { month: "Jan", Deposits: 2890 },
  { month: "Feb", Deposits: 2756 },
]

export function Demo() {
  return (
    <LineChart
      className="h-72"
      data={data}
      index="month"
      categories={["Deposits"]}
    />
  )
}`,
    credits: ["Adapted from Tremor Raw (Apache-2.0)"],
  },
  {
    name: "Combo Chart",
    href: "/components/combochart",
    category: "core",
    isNew: true,
    registry: "combo-chart",
    description: "A chart that draws bars and lines together, so two kinds of values share one axis.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/combo-chart.tsx`,
    dependencies: [{ name: "recharts" }, { name: "@worldstreet/icons" }],
    interaction:
      "Hover or focus the chart to read the bars and the lines at that point in a tooltip. Click a legend item to focus one series. With biaxial on, the lines get their own axis on the right.",
    props: [
      {
        name: "data",
        type: "Record<string, any>[]",
        description: "One object per point on the horizontal axis. Required.",
      },
      {
        name: "index",
        type: "string",
        description: "The key in each data object that holds the horizontal axis value. Required.",
      },
      {
        name: "barSeries",
        type: "{ categories: string[]; colors?; type? }",
        description: "The categories drawn as bars, with their colors and an optional stacked type. Required.",
      },
      {
        name: "lineSeries",
        type: "{ categories: string[]; colors?; connectNulls? }",
        description: "The categories drawn as lines.",
      },
      {
        name: "enableBiaxial",
        type: "boolean",
        default: "false",
        description: "Gives the lines their own axis on the right.",
      },
      {
        name: "showLegend",
        type: "boolean",
        default: "true",
        description: "Shows the legend above the chart.",
      },
      {
        name: "onValueChange",
        type: "(value) => void",
        description: "Makes points and legend items clickable and reports the choice.",
      },
    ],
    usage: `import { ComboChart } from "@/components/ui/combo-chart"

const data = [
  { month: "Jan", Deposits: 2890, Withdrawals: 2338 },
  { month: "Feb", Deposits: 2756, Withdrawals: 2103 },
]

export function Demo() {
  return (
    <ComboChart
      className="h-72"
      data={data}
      index="month"
      barSeries={{ categories: ["Deposits"] }}
      lineSeries={{ categories: ["Withdrawals"] }}
    />
  )
}`,
    credits: ["Adapted from Tremor Raw (Apache-2.0)"],
  },
  {
    name: "Donut Chart",
    href: "/components/donutchart",
    category: "core",
    isNew: true,
    registry: "donut-chart",
    description: "A ring or pie that shows how a total divides into parts.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/donut-chart.tsx`,
    dependencies: [{ name: "recharts" }],
    interaction:
      "Hover or focus a slice to read its name and value in a tooltip. Click a slice to select it and click again to clear it. The donut shows a label in the middle, such as the total.",
    props: [
      {
        name: "data",
        type: "Record<string, any>[]",
        description: "One object per slice. Required.",
      },
      {
        name: "category",
        type: "string",
        description: "The key in each data object that names the slice. Required.",
      },
      {
        name: "value",
        type: "string",
        description: "The key in each data object that holds the size of the slice. Required.",
      },
      {
        name: "variant",
        type: "\"donut\" | \"pie\"",
        default: "\"donut\"",
        description: "A ring with a hole, or a full pie.",
      },
      {
        name: "colors",
        type: "AvailableChartColorsKeys[]",
        default: "chart-1 to chart-6",
        description: "Chart color tokens, in the order of the slices.",
      },
      {
        name: "label",
        type: "string",
        default: "the total",
        description: "Text in the middle of a donut.",
      },
      {
        name: "valueFormatter",
        type: "(value: number) => string",
        description: "Formats values in the tooltip and the label.",
      },
      {
        name: "onValueChange",
        type: "(value) => void",
        description: "Makes slices clickable and reports the choice.",
      },
    ],
    usage: `import { DonutChart } from "@/components/ui/donut-chart"

const data = [
  { asset: "Naira", amount: 4300000 },
  { asset: "Dollar", amount: 2100000 },
]

export function Demo() {
  return (
    <DonutChart
      className="size-64"
      data={data}
      category="asset"
      value="amount"
    />
  )
}`,
    credits: ["Adapted from Tremor Raw (Apache-2.0)"],
  },
  {
    name: "Spark Chart",
    href: "/components/sparkchart",
    category: "core",
    isNew: true,
    registry: "spark-chart",
    description: "A small line, area or bar chart with no axes, for showing a trend inside a row or a card.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/spark-chart.tsx`,
    dependencies: [{ name: "recharts" }],
    interaction:
      "Draws only the shape of the data, with no axes, legend or tooltip, so it fits beside a number. Use the area, line or bar version for the same data.",
    props: [
      {
        name: "data",
        type: "Record<string, any>[]",
        description: "One object per point. Required.",
      },
      {
        name: "index",
        type: "string",
        description: "The key in each data object that holds the horizontal axis value. Required.",
      },
      {
        name: "categories",
        type: "string[]",
        description: "The keys to plot. Required.",
      },
      {
        name: "colors",
        type: "AvailableChartColorsKeys[]",
        default: "chart-1 to chart-6",
        description: "Chart color tokens, in the order of categories.",
      },
      {
        name: "fill",
        type: "\"gradient\" | \"solid\" | \"none\"",
        default: "\"gradient\"",
        description: "On SparkAreaChart, how the area is painted.",
      },
      {
        name: "connectNulls",
        type: "boolean",
        default: "false",
        description: "Draws across points that have no value.",
      },
    ],
    usage: `import { SparkAreaChart } from "@/components/ui/spark-chart"

const data = [
  { day: "Mon", price: 1520 },
  { day: "Tue", price: 1531 },
]

export function Demo() {
  return (
    <SparkAreaChart
      className="h-10 w-28"
      data={data}
      index="day"
      categories={["price"]}
    />
  )
}`,
    credits: ["Adapted from Tremor Raw (Apache-2.0)"],
  },
  {
    name: "Bar List",
    href: "/components/barlist",
    category: "core",
    isNew: true,
    registry: "bar-list",
    description: "A ranked list where each row has a bar that shows its value against the largest.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/bar-list.tsx`,
    dependencies: [],
    interaction:
      "Rows are sorted from largest to smallest and each bar is as wide as its share of the largest value. A row with a link opens it, and a row with a handler is a button that highlights on hover.",
    props: [
      {
        name: "data",
        type: "{ name: string; value: number; href?: string }[]",
        description: "The rows. Required.",
      },
      {
        name: "valueFormatter",
        type: "(value: number) => string",
        description: "Formats the value at the end of each row.",
      },
      {
        name: "sortOrder",
        type: "\"ascending\" | \"descending\" | \"none\"",
        default: "\"descending\"",
        description: "How rows are ordered.",
      },
      {
        name: "showAnimation",
        type: "boolean",
        default: "false",
        description: "Animates the bars when values change.",
      },
      {
        name: "onValueChange",
        type: "(row) => void",
        description: "Makes each row a button and reports the row chosen.",
      },
    ],
    usage: `import { BarList } from "@/components/ui/bar-list"

const data = [
  { name: "Food and drink", value: 184000 },
  { name: "Transport", value: 96000 },
]

export function Demo() {
  return <BarList data={data} />
}`,
    credits: ["Adapted from Tremor Raw (Apache-2.0)"],
  },
  {
    name: "Category Bar",
    href: "/components/categorybar",
    category: "core",
    isNew: true,
    registry: "category-bar",
    description: "A single bar split into ranges, with a marker that shows where a value falls.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/category-bar.tsx`,
    dependencies: [],
    interaction:
      "The bar is cut into colored ranges whose sizes follow the values. A marker sits at the current value and shows a tooltip on hover or focus. Labels under the bar mark where each range ends.",
    props: [
      {
        name: "values",
        type: "number[]",
        description: "The size of each range, in order. Required.",
      },
      {
        name: "colors",
        type: "AvailableChartColorsKeys[]",
        description: "Chart color tokens, one for each range.",
      },
      {
        name: "marker",
        type: "{ value: number; tooltip?: string; showAnimation?: boolean }",
        description: "Where the current value sits, with an optional tooltip.",
      },
      {
        name: "showLabels",
        type: "boolean",
        default: "true",
        description: "Shows the range ends under the bar.",
      },
    ],
    usage: `import { CategoryBar } from "@/components/ui/category-bar"

export function Demo() {
  return (
    <CategoryBar
      values={[580, 120, 100, 100]}
      colors={["chart-6", "chart-5", "chart-2", "chart-3"]}
      marker={{ value: 742, tooltip: "742, Good" }}
    />
  )
}`,
    credits: ["Adapted from Tremor Raw (Apache-2.0)"],
  },
  {
    name: "Progress Bar",
    href: "/components/progressbar",
    category: "core",
    isNew: true,
    registry: "progress-bar",
    description: "A horizontal bar that fills to show how far along something is, with an optional label.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/progress-bar.tsx`,
    dependencies: [{ name: "class-variance-authority" }],
    interaction:
      "The bar fills to value out of max. A label can sit to the right. Use the variant to color it for neutral, warning, error or success.",
    props: [
      {
        name: "value",
        type: "number",
        default: "0",
        description: "How far along it is.",
      },
      {
        name: "max",
        type: "number",
        default: "100",
        description: "The value at which the bar is full.",
      },
      {
        name: "variant",
        type: "\"default\" | \"neutral\" | \"warning\" | \"error\" | \"success\"",
        default: "\"default\"",
        description: "The color of the bar.",
      },
      {
        name: "label",
        type: "string",
        description: "Text to the right of the bar.",
      },
      {
        name: "showAnimation",
        type: "boolean",
        default: "false",
        description: "Animates the bar when the value changes.",
      },
    ],
    usage: `import { ProgressBar } from "@/components/ui/progress-bar"

export function Demo() {
  return <ProgressBar value={72} label="72%" />
}`,
    credits: ["Adapted from Tremor Raw (Apache-2.0)"],
  },
  {
    name: "Progress Circle",
    href: "/components/progresscircle",
    category: "core",
    isNew: true,
    registry: "progress-circle",
    description: "A ring that fills to show how far along something is, with room for a value in the middle.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/progress-circle.tsx`,
    dependencies: [{ name: "class-variance-authority" }],
    interaction:
      "The ring fills to value out of max, and whatever you put inside sits in the middle. Use the variant to color it for neutral, warning, error or success.",
    props: [
      {
        name: "value",
        type: "number",
        default: "0",
        description: "How far along it is.",
      },
      {
        name: "max",
        type: "number",
        default: "100",
        description: "The value at which the ring is full.",
      },
      {
        name: "variant",
        type: "\"default\" | \"neutral\" | \"warning\" | \"error\" | \"success\"",
        default: "\"default\"",
        description: "The color of the ring.",
      },
      {
        name: "radius",
        type: "number",
        default: "32",
        description: "The outer radius in pixels.",
      },
      {
        name: "strokeWidth",
        type: "number",
        default: "6",
        description: "The thickness of the ring in pixels.",
      },
      {
        name: "children",
        type: "React.ReactNode",
        description: "Content in the middle.",
      },
    ],
    usage: `import { ProgressCircle } from "@/components/ui/progress-circle"

export function Demo() {
  return (
    <ProgressCircle value={72}>
      <span>72%</span>
    </ProgressCircle>
  )
}`,
    credits: ["Adapted from Tremor Raw (Apache-2.0)"],
  },
  {
    name: "Tracker",
    href: "/components/tracker",
    category: "core",
    isNew: true,
    registry: "tracker",
    description: "A row of small blocks that shows status over time, such as daily uptime.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/tracker.tsx`,
    dependencies: [{ name: "radix-ui" }],
    interaction:
      "Each block is one period and takes the color you give it. Hover or focus a block to read its tooltip. Blocks sit edge to edge and the ends are rounded.",
    props: [
      {
        name: "data",
        type: "{ color?: string; tooltip?: string }[]",
        description: "One entry per block, with a color class and a tooltip. Required.",
      },
      {
        name: "defaultBackgroundColor",
        type: "string",
        default: "\"bg-fg-muted\"",
        description: "The color class for a block with no color.",
      },
      {
        name: "hoverEffect",
        type: "boolean",
        default: "false",
        description: "Dims a block on hover.",
      },
    ],
    usage: `import { Tracker } from "@/components/ui/tracker"

const data = [
  { color: "bg-success-solid", tooltip: "Day 1: Operational" },
  { color: "bg-error-solid", tooltip: "Day 2: Outage" },
]

export function Demo() {
  return <Tracker data={data} />
}`,
    credits: ["Adapted from Tremor Raw (Apache-2.0)"],
  },
  {
    name: "Sidebar",
    href: "/components/sidebar",
    category: "core",
    isNew: true,
    registry: "sidebar",
    description: "A navigation sidebar with grouped rows, a brand tint on the current row and a sheet on small screens.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/sidebar.tsx`,
    dependencies: [{ name: "radix-ui" }, { name: "@worldstreet/icons" }],
    interaction:
      "Rows are 40px tall with rounded-control corners, a 24px icon and 14px medium text. The current row has a clear brand tint, brand-colored text and a filled icon that pops once; the others turn gray on hover and press down. Group labels sit above their rows, and a badge sits at the end of a row. The trigger closes and opens the sidebar. With the icon variant, closing leaves a rail of icons and each icon shows its label in a tooltip on hover or focus, and the labels stay available to screen readers. Below 768px the sidebar opens in a sheet from the left instead.",
    props: [
      {
        name: "SidebarProvider open",
        type: "boolean",
        description: "Controlled open state; pair it with onOpenChange. Save it to the person's account if it should persist.",
      },
      {
        name: "SidebarProvider defaultOpen",
        type: "boolean",
        default: "true",
        description: "Starts open or hidden when you don't control it.",
      },
      {
        name: "Sidebar side",
        type: '"left" | "right"',
        default: '"left"',
        options: ["left", "right"],
        description: "Which edge it sits on, and which edge the sheet opens from.",
      },
      {
        name: "Sidebar collapsible",
        type: '"offcanvas" | "icon" | "none"',
        default: '"offcanvas"',
        options: ["offcanvas", "icon", "none"],
        description: "What closing does. offcanvas hides the sidebar, icon shrinks it to a 64px rail that keeps the icons, and none keeps it always visible. Style header and footer content for the rail with group-data-[icon-only=true]/sidebar:hidden.",
      },
      {
        name: "SidebarMenuButton isActive",
        type: "boolean",
        default: "false",
        description: "Marks the current row with the brand tint and aria-current. Set data-filled on its icon, except for icons with a mark inside, such as BadgeCheckIcon and SettingsIcon.",
      },
      {
        name: "asChild",
        type: "boolean",
        default: "false",
        description: "On rows and labels, renders your link or heading instead of a button.",
      },
      {
        name: "SidebarMenuButton tooltip",
        type: "string",
        description: "A label shown to the right of the row on hover or focus, only while the sidebar is a rail of icons.",
      },
    ],
    usage: `import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { HomeIcon } from "@worldstreet/icons"

export function Demo() {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent aria-label="Main">
          <SidebarGroup>
            <SidebarGroupLabel>Money</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive>
                  <a href="/">
                    <HomeIcon data-filled />
                    <span>Home</span>
                    <SidebarMenuBadge>New</SidebarMenuBadge>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <SidebarTrigger />
      </SidebarInset>
    </SidebarProvider>
  )
}`,
    credits: ["Built on the shadcn/ui Sidebar"],
  },
  {
    name: "Stack",
    href: "/components/stack",
    category: "core",
    isNew: true,
    registry: "stack",
    description: "Lays out related items with a gap from the proximity ladder, so grouping comes from space, not boxes.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/stack.tsx`,
    dependencies: [{ name: "radix-ui" }, { name: "class-variance-authority" }],
    interaction:
      "Nest stacks from the inside out with growing gaps: sm inside an item, grid between items, md from a heading to its items, section between sections. Each level is at least 1.5 times the one inside it, so related things read as a group. Switch between Ladder and Even to see a grid fall apart when the gaps are equal.",
    props: [
      {
        name: "gap",
        type: '"none" | "xs" | "sm" | "grid" | "md" | "lg" | "xl" | "section"',
        default: '"sm"',
        options: ["none", "xs", "sm", "grid", "md", "lg", "xl", "section"],
        description:
          "Spacing role: 4, 12, 16, 24, 32 (40 on marketing), 48 (64 on marketing) or 64px (96 from 1024px). grid is for repeated items in a collection.",
      },
      {
        name: "direction",
        type: '"column" | "row"',
        default: '"column"',
        options: ["column", "row"],
        description: "Stack vertically or in a row.",
      },
      {
        name: "align",
        type: '"start" | "center" | "end" | "baseline" | "stretch"',
        options: ["start", "center", "end", "baseline", "stretch"],
        description: "Cross-axis alignment.",
      },
      {
        name: "justify",
        type: '"start" | "center" | "end" | "between"',
        options: ["start", "center", "end", "between"],
        description: "Main-axis alignment.",
      },
      {
        name: "wrap",
        type: "boolean",
        description: "Lets a row wrap onto more lines.",
      },
      {
        name: "asChild",
        type: "boolean",
        default: "false",
        description: "Applies the stack to your own element, such as a section, ul or ol.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes. Add grid and grid-cols-* to lay a collection out in columns with the same gap.",
      },
    ],
    usage: `import { Stack } from "@/components/ui/stack"

export function Deals() {
  return (
    <Stack gap="md" asChild>
      <section>
        <h2 className="type-heading-4">Deals near you</h2>
        <Stack gap="grid" className="grid grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <Stack key={p.id} gap="sm">
              <img src={p.image} alt={p.alt} />
              <Stack gap="xs">
                <span className="type-label">{p.name}</span>
                <span className="type-body-sm text-fg-muted">{p.price}</span>
              </Stack>
            </Stack>
          ))}
        </Stack>
      </section>
    </Stack>
  )
}`,
    credits: ["Gestalt law of proximity"],
  },
  {
    name: "Badge",
    href: "/components/badge",
    category: "core",
    isNew: true,
    registry: "badge",
    description: "A small pill label for a status, a count or a tag.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/badge.tsx`,
    dependencies: [{ name: "radix-ui" }, { name: "class-variance-authority" }],
    interaction:
      "Badges are static labels. Rendered as a link, they darken on hover.",
    props: [
      {
        name: "variant",
        type: '"default" | "secondary" | "success" | "warning" | "info" | "destructive" | "outline" | "ghost" | "link"',
        default: '"default"',
        options: ["default", "secondary", "success", "warning", "info", "destructive", "outline", "ghost", "link"],
        description:
          "Color and fill. The status variants use the WorldStreet success, warning, info and error colors.",
      },
      {
        name: "asChild",
        type: "boolean",
        default: "false",
        description: "Renders your child element, like a link, with the badge styles.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes merged onto the badge.",
      },
    ],
    usage: `import { Badge } from "@/components/ui/badge"

export function Demo() {
  return <Badge variant="success">Paid</Badge>
}`,
    credits: ["Restyled from shadcn/ui"],
  },
  {
    name: "Chip",
    href: "/components/chip",
    category: "core",
    isNew: true,
    registry: "chip",
    description:
      "A compact pill for a filter you toggle on and off, or a tag you can remove.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/chip.tsx`,
    dependencies: [{ name: "@worldstreet/icons" }],
    interaction:
      "Click a filter chip to select it; it turns gold and shows a check. Click again to clear it. A removable chip has its own close button that takes it away.",
    props: [
      {
        name: "selected",
        type: "boolean",
        description:
          "Whether a filter chip is on. Screen readers announce it as a pressed toggle.",
      },
      {
        name: "onRemove",
        type: "() => void",
        description:
          "Makes the chip a removable tag with a close button, called when it is clicked. Can't be combined with selected.",
      },
      {
        name: "removeLabel",
        type: "string",
        default: '"Remove"',
        description: "Accessible name for the close button. Name the tag, like Remove Lagos.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes merged onto the chip.",
      },
    ],
    usage: `import { Chip } from "@/components/ui/chip"

export function Demo() {
  const [on, setOn] = useState(false)
  return (
    <Chip selected={on} onClick={() => setOn(!on)}>
      Pending
    </Chip>
  )
}

// a removable tag
<Chip onRemove={() => remove("lagos")} removeLabel="Remove Lagos">
  Lagos
</Chip>`,
  },
  {
    name: "Avatar",
    href: "/components/avatar",
    category: "core",
    isNew: true,
    registry: "avatar",
    description:
      "A round picture of a person or account, with an initials fallback, a status dot and stacked groups.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/avatar.tsx`,
    dependencies: [{ name: "radix-ui" }],
    interaction:
      "The image shows once it loads. Until then, or if it fails, the fallback initials show instead.",
    props: [
      {
        name: "size",
        type: '"xs" | "sm" | "md" | "lg" | "xl" | "2xl"',
        default: '"md"',
        options: ["xs", "sm", "md", "lg", "xl", "2xl"],
        description:
          "Diameter from 24 to 96px. xs to lg match the button heights, so an avatar lines up with a control beside it.",
      },
      {
        name: "className",
        type: "string",
        description:
          "Extra classes merged onto the root. AvatarImage, AvatarFallback, AvatarBadge, AvatarGroup and AvatarGroupCount take one too.",
      },
    ],
    usage: `import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function Demo() {
  return (
    <Avatar size="lg">
      <AvatarImage src="/ada.jpg" alt="Ada Obi" />
      <AvatarFallback>AO</AvatarFallback>
      <AvatarBadge />
    </Avatar>
  )
}`,
    credits: ["Restyled from shadcn/ui"],
  },
  {
    name: "Card",
    href: "/components/card",
    category: "core",
    isNew: true,
    registry: "card",
    description: "A bordered surface that groups a title, content and actions.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/card.tsx`,
    interaction:
      "Cards are static containers. Put a button in CardAction to pin it to the top-right corner of the header.",
    props: [
      {
        name: "className",
        type: "string",
        description:
          "Extra classes merged onto the card. CardHeader, CardTitle, CardDescription, CardAction, CardContent and CardFooter take one too.",
      },
    ],
    usage: `import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function Demo() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Wallet</CardTitle>
        <CardDescription>Available balance</CardDescription>
      </CardHeader>
      <CardContent>₦482,100.00</CardContent>
    </Card>
  )
}`,
    credits: ["Restyled from shadcn/ui"],
  },
  {
    name: "Table",
    href: "/components/table",
    category: "core",
    isNew: true,
    registry: "table",
    description: "A data table with muted column headers, row hover and aligned figures.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/table.tsx`,
    interaction:
      "Rows highlight on hover. A row with data-state set to selected stays tinted gold. Wide tables scroll sideways inside their container.",
    props: [
      {
        name: "className",
        type: "string",
        description:
          "Extra classes merged onto the table. Every part, from TableHeader to TableCaption, takes one too.",
      },
    ],
    usage: `import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export function Demo() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Reference</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>TRX-1042</TableCell>
          <TableCell className="text-right">₦12,500.00</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}`,
    credits: ["Restyled from shadcn/ui"],
  },
  {
    name: "Text field",
    href: "/components/textfield",
    category: "core",
    isNew: true,
    registry: "input",
    description: "A single-line text field.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/input.tsx`,
    interaction:
      "Click or tab in and type. Set aria-invalid to give the field an error border. Read-only and disabled fields get a tinted fill.",
    props: [
      {
        name: "type",
        type: "string",
        default: '"text"',
        description: "Any HTML input type, like email, password, search or file.",
      },
      {
        name: "aria-invalid",
        type: "boolean",
        description: "Shows the error border. Pair it with a message linked by aria-describedby.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes merged onto the input. Every other input prop passes through.",
      },
    ],
    usage: `import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function Demo() {
  return (
    <div className="grid gap-stack-xs">
      <Label htmlFor="email">Email</Label>
      <Input id="email" type="email" placeholder="you@example.com" />
    </div>
  )
}`,
    credits: ["Restyled from shadcn/ui"],
  },
  {
    name: "Scroll area",
    href: "/components/scrollarea",
    category: "core",
    isNew: true,
    registry: "scroll-area",
    description: "A region that scrolls with a slim, themed scrollbar.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/scroll-area.tsx`,
    dependencies: [{ name: "radix-ui" }],
    interaction:
      "Scroll with a wheel, trackpad, touch or the keyboard. The scrollbar appears while the pointer is over the region and stays out of the way otherwise. Give a vertical area a height or max height; give a horizontal one content wider than itself.",
    props: [
      {
        name: "orientation",
        type: '"vertical" | "horizontal" | "both"',
        default: '"vertical"',
        options: ["vertical", "horizontal", "both"],
        description: "Which way it scrolls. A horizontal area needs bottom padding on its content so the bar doesn't cover it.",
      },
      {
        name: "viewportClassName",
        type: "string",
        description: "Extra classes on the scrolling element itself.",
      },
    ],
    usage: `import { ScrollArea } from "@/components/ui/scroll-area"

export function Demo() {
  return (
    <ScrollArea orientation="horizontal">
      <div className="flex w-max gap-stack-xs pb-3">{chips}</div>
    </ScrollArea>
  )
}`,
    credits: ["Restyled from shadcn/ui"],
  },
  {
    name: "Search field",
    href: "/components/searchfield",
    category: "core",
    isNew: true,
    registry: "search-input",
    description: "A pill-shaped search box with a clear button and an optional submit.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/search-input.tsx`,
    dependencies: [{ name: "@worldstreet/icons" }],
    interaction:
      "Type to show a clear button, which empties the field and keeps focus in it. Put it in a form with role=search when it submits; leave the submit off when results filter as you type. The pill shape belongs to search only, so people can tell it from other fields.",
    props: [
      { name: "size", type: '"default" | "lg"', default: '"default"', options: ["default", "lg"], description: "Height of the field. lg for a page's main search." },
      { name: "submitLabel", type: "string", description: "Adds a submit button with this text." },
      { name: "iconSubmit", type: "boolean", default: "false", description: "Makes the submit a magnifier at the end of the field, named by submitLabel." },
      { name: "wrapperClassName", type: "string", description: "Classes on the wrapper. className goes to the input, and every other input prop passes through." },
    ],
    usage: `import { SearchInput } from "@/components/ui/search-input"

export function Demo() {
  return (
    <form role="search">
      <SearchInput size="lg" iconSubmit submitLabel="Search" aria-label="Search the store" />
    </form>
  )
}`,
  },
  {
    name: "Textarea",
    href: "/components/textarea",
    category: "core",
    isNew: true,
    registry: "textarea",
    description: "A multi-line text field that grows with its content.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/textarea.tsx`,
    interaction:
      "Type to fill it; it grows a line at a time from 96px tall. Set aria-invalid for the error border.",
    props: [
      {
        name: "aria-invalid",
        type: "boolean",
        description: "Shows the error border.",
      },
      {
        name: "className",
        type: "string",
        description:
          "Extra classes merged onto the textarea. Every other textarea prop passes through.",
      },
    ],
    usage: `import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export function Demo() {
  return (
    <div className="grid gap-stack-xs">
      <Label htmlFor="note">Note</Label>
      <Textarea id="note" placeholder="What is this payment for?" />
    </div>
  )
}`,
    credits: ["Restyled from shadcn/ui"],
  },
  {
    name: "Amount input",
    href: "/components/amountinput",
    category: "core",
    isNew: true,
    registry: "amount-input",
    description:
      "A money field that shows the currency symbol and groups the digits as you type.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/amount-input.tsx`,
    interaction:
      "Type a number and separators appear as you go, with the cursor staying put. Letters are ignored, and decimals stop at the currency's limit, 2 for naira and none for yen. Backspace steps over a separator. Leave the field and the decimals fill out, so 12.5 becomes 12.50.",
    props: [
      {
        name: "value",
        type: "number | null",
        description: "The amount, for a controlled field. null when empty.",
      },
      {
        name: "defaultValue",
        type: "number | null",
        description: "Starting amount for an uncontrolled field.",
      },
      {
        name: "onValueChange",
        type: "(value: number | null) => void",
        description: "Called with the parsed number whenever the amount changes.",
      },
      {
        name: "currency",
        type: "string",
        default: '"NGN"',
        description: "ISO 4217 code. Sets the symbol and how many decimals are allowed.",
      },
      {
        name: "locale",
        type: "string",
        default: '"en-NG"',
        description:
          "Sets the separators and which side the symbol sits on, so de-DE gives 1.234,50 €.",
      },
      {
        name: "size",
        type: '"md" | "xl"',
        default: '"md"',
        options: ["md", "xl"],
        description: "md matches the other fields; xl is a 56px field with large digits for amount entry.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes merged onto the wrapper. Other input props go to the input.",
      },
    ],
    usage: `import { AmountInput } from "@/components/ui/amount-input"

export function Demo() {
  const [amount, setAmount] = useState<number | null>(null)
  return (
    <AmountInput
      aria-label="Amount to send"
      value={amount}
      onValueChange={setAmount}
      size="xl"
    />
  )
}`,
  },
  {
    name: "Copy field",
    href: "/components/copyfield",
    category: "core",
    isNew: true,
    registry: "copy-field",
    description: "A read-only field with a button that copies its value.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/copy-field.tsx`,
    dependencies: [{ name: "@worldstreet/icons" }],
    interaction:
      "Click the copy button and the value goes to your clipboard; the icon turns to a green check for 2 seconds and screen readers hear Copied. Focusing the field selects the whole value.",
    props: [
      {
        name: "value",
        type: "string",
        required: true,
        description: "The text shown and copied.",
      },
      {
        name: "onCopy",
        type: "(value: string) => void",
        description: "Called after the value lands on the clipboard.",
      },
      {
        name: "copyLabel",
        type: "string",
        default: '"Copy"',
        description: "Accessible name for the button. Name what it copies, like Copy account number.",
      },
      {
        name: "mono",
        type: "boolean",
        default: "false",
        description: "Shows the value in the code font, for keys, addresses and references.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes merged onto the wrapper. Other input props go to the input.",
      },
    ],
    usage: `import { CopyField } from "@/components/ui/copy-field"

export function Demo() {
  return (
    <CopyField
      aria-label="Account number"
      value="0123456789"
      copyLabel="Copy account number"
    />
  )
}`,
  },
  {
    name: "Checkbox",
    href: "/components/checkbox",
    category: "core",
    isNew: true,
    registry: "checkbox",
    description: "A checkbox with checked, unchecked and mixed states.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/checkbox.tsx`,
    dependencies: [{ name: "radix-ui" }, { name: "@worldstreet/icons" }],
    interaction:
      "Click the box or its label, or press Space, to toggle it. It fills gold with a check. A mixed checkbox shows a dash, for a parent whose children are only partly checked.",
    props: [
      {
        name: "checked",
        type: 'boolean | "indeterminate"',
        description: "The state, for a controlled checkbox. indeterminate shows the dash.",
      },
      {
        name: "onCheckedChange",
        type: '(checked: boolean | "indeterminate") => void',
        description: "Called when the user toggles it.",
      },
      {
        name: "className",
        type: "string",
        description:
          "Extra classes merged onto the box. The rest of the Radix Checkbox props pass through.",
      },
    ],
    usage: `import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

export function Demo() {
  return (
    <Label>
      <Checkbox defaultChecked />
      Email me receipts
    </Label>
  )
}`,
    credits: ["Restyled from shadcn/ui"],
  },
  {
    name: "Radio group",
    href: "/components/radiogroup",
    category: "core",
    isNew: true,
    registry: "radio-group",
    description: "A set of options where only one can be picked.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/radio-group.tsx`,
    dependencies: [{ name: "radix-ui" }],
    interaction:
      "Click an option or its label to pick it. Tab moves into the group and arrow keys move between options.",
    props: [
      {
        name: "value",
        type: "string",
        description: "The picked option, for a controlled group. Use defaultValue otherwise.",
      },
      {
        name: "onValueChange",
        type: "(value: string) => void",
        description: "Called with the newly picked option.",
      },
      {
        name: "className",
        type: "string",
        description:
          "Extra classes merged onto the group. RadioGroupItem takes one too, and the rest of the Radix props pass through.",
      },
    ],
    usage: `import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export function Demo() {
  return (
    <RadioGroup defaultValue="bank">
      <Label><RadioGroupItem value="bank" /> Bank transfer</Label>
      <Label><RadioGroupItem value="card" /> Card</Label>
    </RadioGroup>
  )
}`,
    credits: ["Restyled from shadcn/ui"],
  },
  {
    name: "Switch",
    href: "/components/switch",
    category: "core",
    isNew: true,
    registry: "switch",
    description: "A toggle for a setting that takes effect right away.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/switch.tsx`,
    dependencies: [{ name: "radix-ui" }],
    interaction:
      "Click it or press Space to flip it. The thumb slides across and the track turns gold when on.",
    props: [
      {
        name: "size",
        type: '"sm" | "default"',
        default: '"default"',
        options: ["sm", "default"],
        description: "A 40 by 24px switch, or a 28 by 16px one for dense rows. Both have a 24px tap area or more.",
      },
      {
        name: "checked",
        type: "boolean",
        description: "Whether it is on, for a controlled switch. Use defaultChecked otherwise.",
      },
      {
        name: "onCheckedChange",
        type: "(checked: boolean) => void",
        description: "Called when the user flips it.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes merged onto the track.",
      },
    ],
    usage: `import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

export function Demo() {
  return (
    <Label>
      <Switch defaultChecked />
      Price alerts
    </Label>
  )
}`,
    credits: ["Restyled from shadcn/ui"],
  },
  {
    name: "Slider",
    href: "/components/slider",
    category: "core",
    isNew: true,
    registry: "slider",
    description: "A slider for picking a value or a range along a track.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/slider.tsx`,
    dependencies: [{ name: "radix-ui" }],
    interaction:
      "Drag a thumb or click the track to jump there. Arrow keys nudge by one step, Page Up and Page Down by ten, Home and End to the ends. Pass two values for a range with two thumbs.",
    props: [
      {
        name: "defaultValue",
        type: "number[]",
        description: "Starting value, one number per thumb. Use value and onValueChange to control it.",
      },
      {
        name: "min",
        type: "number",
        default: "0",
        description: "Lowest value.",
      },
      {
        name: "max",
        type: "number",
        default: "100",
        description: "Highest value.",
      },
      {
        name: "step",
        type: "number",
        default: "1",
        description: "Amount each move snaps to.",
      },
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        default: '"horizontal"',
        options: ["horizontal", "vertical"],
        description: "Direction of the track. A vertical slider is at least 176px tall.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes merged onto the root. The rest of the Radix Slider props pass through.",
      },
    ],
    usage: `import { Slider } from "@/components/ui/slider"

export function Demo() {
  return <Slider defaultValue={[40]} aria-label="Volume" />
}`,
    credits: ["Restyled from shadcn/ui"],
  },
  {
    name: "Tabs",
    href: "/components/tabs",
    category: "core",
    isNew: true,
    registry: "tabs",
    description:
      "Tabs that switch between panels, as a segmented control or an underlined row.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/tabs.tsx`,
    dependencies: [{ name: "radix-ui" }, { name: "class-variance-authority" }],
    interaction:
      "Click a tab to show its panel. Arrow keys move between tabs. The active tab lifts out of the track, or gets a gold underline in the line style.",
    props: [
      {
        name: "variant",
        type: '"default" | "line"',
        default: '"default"',
        options: ["default", "line"],
        description: "Set on TabsList. default is a segmented control; line is a row of tabs with an underline.",
      },
      {
        name: "defaultValue",
        type: "string",
        description: "Set on Tabs. The tab open at first; use value and onValueChange to control it.",
      },
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        default: '"horizontal"',
        options: ["horizontal", "vertical"],
        description: "Set on Tabs. Stacks the tabs in a column beside the panel.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes merged onto each part.",
      },
    ],
    usage: `import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function Demo() {
  return (
    <Tabs defaultValue="buy">
      <TabsList>
        <TabsTrigger value="buy">Buy</TabsTrigger>
        <TabsTrigger value="sell">Sell</TabsTrigger>
      </TabsList>
      <TabsContent value="buy">Buy gold at today's price.</TabsContent>
      <TabsContent value="sell">Sell from your holdings.</TabsContent>
    </Tabs>
  )
}`,
    credits: ["Restyled from shadcn/ui"],
  },
  {
    name: "Breadcrumb",
    href: "/components/breadcrumb",
    category: "core",
    isNew: true,
    registry: "breadcrumb",
    description: "A trail of links that shows where a page sits in the hierarchy.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/breadcrumb.tsx`,
    dependencies: [{ name: "radix-ui" }, { name: "@worldstreet/icons" }],
    interaction:
      "Click a parent link to go back up. The current page is plain text, and long trails wrap onto a second line.",
    props: [
      {
        name: "asChild",
        type: "boolean",
        default: "false",
        description: "Set on BreadcrumbLink. Renders your own link, like Next.js Link, with the breadcrumb styles.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes merged onto each part.",
      },
    ],
    usage: `import {
  Breadcrumb, BreadcrumbItem, BreadcrumbLink,
  BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export function Demo() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Settings</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}`,
    credits: ["Restyled from shadcn/ui"],
  },
  {
    name: "Pagination",
    href: "/components/pagination",
    category: "core",
    isNew: true,
    registry: "pagination",
    description: "Page links for moving through long lists of results.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/pagination.tsx`,
    dependencies: [{ name: "@worldstreet/icons" }],
    interaction:
      "Click a number to jump to that page, or Previous and Next to step. The current page is filled. On narrow screens Previous and Next shrink to arrows.",
    props: [
      {
        name: "isActive",
        type: "boolean",
        default: "false",
        description: "Set on PaginationLink. Marks the current page, filled and announced as the current page.",
      },
      {
        name: "size",
        type: '"xs" | "sm" | "default" | "lg" | "icon-xs" | "icon-sm" | "icon" | "icon-lg"',
        default: '"icon"',
        description: "Set on PaginationLink. Uses the Button sizes.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes merged onto each part.",
      },
    ],
    usage: `import {
  Pagination, PaginationContent, PaginationItem,
  PaginationLink, PaginationNext, PaginationPrevious,
} from "@/components/ui/pagination"

export function Demo() {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem><PaginationPrevious href="?page=1" /></PaginationItem>
        <PaginationItem><PaginationLink href="?page=1">1</PaginationLink></PaginationItem>
        <PaginationItem><PaginationLink href="?page=2" isActive>2</PaginationLink></PaginationItem>
        <PaginationItem><PaginationNext href="?page=3" /></PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}`,
    credits: ["Restyled from shadcn/ui"],
  },
  {
    name: "Tooltip",
    href: "/components/tooltip",
    category: "core",
    isNew: true,
    registry: "tooltip",
    description: "A short label that appears when you hover or focus an element.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/tooltip.tsx`,
    dependencies: [{ name: "radix-ui" }],
    interaction:
      "Hover the trigger for 200ms or tab to it and the label fades in beside it. Move away, press Escape or click and it hides. It flips side when it would run off screen.",
    props: [
      {
        name: "side",
        type: '"top" | "right" | "bottom" | "left"',
        default: '"top"',
        options: ["top", "right", "bottom", "left"],
        description: "Set on TooltipContent. Preferred side of the trigger.",
      },
      {
        name: "sideOffset",
        type: "number",
        default: "4",
        description: "Set on TooltipContent. Gap from the trigger in pixels.",
      },
      {
        name: "delayDuration",
        type: "number",
        default: "200",
        description:
          "Set on Tooltip or TooltipProvider. Milliseconds of hover before it opens. Wrap a toolbar in one TooltipProvider so moving between its tooltips skips the delay.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes merged onto TooltipContent.",
      },
    ],
    usage: `import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

export function Demo() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline">Fees</Button>
      </TooltipTrigger>
      <TooltipContent>No fees on transfers under ₦10,000</TooltipContent>
    </Tooltip>
  )
}`,
    credits: ["Restyled from shadcn/ui"],
  },
  {
    name: "Currency symbol",
    href: "/components/currencysymbol",
    category: "core",
    isNew: true,
    registry: "currency-symbol",
    description: "The flag, coin logo or written sign for a currency, shown the same way everywhere money appears.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/currency-symbol.tsx`,
    dependencies: [{ name: "country-flag-icons" }, { name: "class-variance-authority" }],
    interaction:
      "Shows the country flag or the coin logo, and the written sign when asked or when there is neither. Screen readers hear the currency name; add aria-hidden when the name is written beside it.",
    props: [
      { name: "code", type: "CurrencyCode", required: true, description: "ISO code such as NGN or USD, or a coin ticker such as BTC." },
      { name: "variant", type: '"mark" | "sign"', default: '"mark"', options: ["mark", "sign"], description: "Flag or coin logo, or the written sign." },
      {
        name: "size",
        type: '"sm" | "default" | "lg"',
        default: '"default"',
        options: ["sm", "default", "lg"],
        description: "Mark size: 32, 40 or 48px.",
      },
      { name: "className", type: "string", description: "Extra classes merged onto the root." },
    ],
    usage: `import { CurrencySymbol } from "@/components/ui/currency-symbol"

export function Demo() {
  return <CurrencySymbol code="NGN" />
}`,
  },
  {
    name: "Language symbol",
    href: "/components/languagesymbol",
    category: "core",
    isNew: true,
    registry: "language-symbol",
    description: "The mark for a language: a country flag, or a character from its own writing.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/language-symbol.tsx`,
    dependencies: [{ name: "country-flag-icons" }, { name: "class-variance-authority" }],
    interaction:
      "Shows a country flag, or in the script view two letters or a character from the language's writing. Screen readers hear the language name; add aria-hidden when the name is written beside it.",
    props: [
      { name: "code", type: "LanguageCode", required: true, description: "Language code such as en, fr or ar." },
      { name: "variant", type: '"flag" | "script"', default: '"flag"', options: ["flag", "script"], description: "Country flag, or the writing mark." },
      { name: "region", type: "Region", description: "Another flag for the language, such as US for English or BR for Portuguese." },
      {
        name: "size",
        type: '"sm" | "default" | "lg"',
        default: '"default"',
        options: ["sm", "default", "lg"],
        description: "Mark size: 32, 40 or 48px.",
      },
      { name: "className", type: "string", description: "Extra classes merged onto the root." },
    ],
    usage: `import { LanguageSymbol } from "@/components/ui/language-symbol"

export function Demo() {
  return <LanguageSymbol code="ar" />
}`,
  },
  {
    name: "Language switcher",
    href: "/components/languageswitcher",
    category: "core",
    isNew: true,
    registry: "language-switcher",
    description: "A menu for choosing the language, with search and each language written in its own script.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/language-switcher.tsx`,
    dependencies: [{ name: "radix-ui" }, { name: "@worldstreet/icons" }, { name: "country-flag-icons" }],
    interaction:
      "Opens a menu on larger screens and a bottom sheet on phones. Typing filters the list, the arrow keys move through it and Enter picks. The current choice is tinted and checked.",
    props: [
      { name: "value", type: 'LanguageCode', description: "The chosen code, when you control it." },
      { name: "defaultValue", type: 'LanguageCode', default: '"en"', description: "The starting code when you do not." },
      { name: "onValueChange", type: '(code: LanguageCode) => void', description: "Called when someone picks another one. Save it here." },
      { name: "languages", type: 'LanguageCode[]', description: "Which languages to offer, in order. Defaults to all of them." },
      { name: "regions", type: 'Partial<Record<LanguageCode, Region>>', description: "Another flag for a language, such as US for English." },
      { name: "trigger", type: '"pill" | "bar" | "icon" | "row"', default: '"pill"', options: ["pill", "bar", "icon", "row"], description: "Button style: filled pill, plain for strips, mark only for tight spaces, or a full width settings row." },
      { name: "align", type: '"start" | "center" | "end"', default: '"end"', description: "Which edge of the button the menu lines up with." },
      { name: "experience", type: '"app" | "website"', default: '"app"', description: "An app opens a bottom sheet on phones; a website keeps the menu." },
      { name: "disabled", type: 'boolean', default: 'false', description: "Stops the menu opening." },
      { name: "className", type: 'string', description: "Extra classes merged onto the button." },
    ],
    usage: `"use client"

import { LanguageSwitcher } from "@/components/ui/language-switcher"

export function Demo() {
  return <LanguageSwitcher languages={["en", "fr", "ar"]} onValueChange={(code) => console.log(code)} />
}`,
  },
  {
    name: "Currency switcher",
    href: "/components/currencyswitcher",
    category: "core",
    isNew: true,
    registry: "currency-switcher",
    description: "A menu for choosing the currency amounts are shown in, with search, flags and coin logos.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/currency-switcher.tsx`,
    dependencies: [{ name: "radix-ui" }, { name: "@worldstreet/icons" }, { name: "country-flag-icons" }],
    interaction:
      "Opens a menu on larger screens and a bottom sheet on phones. Typing filters the list, the arrow keys move through it and Enter picks. The current choice is tinted and checked.",
    props: [
      { name: "value", type: 'CurrencyCode', description: "The chosen code, when you control it." },
      { name: "defaultValue", type: 'CurrencyCode', default: '"NGN"', description: "The starting code when you do not." },
      { name: "onValueChange", type: '(code: CurrencyCode) => void', description: "Called when someone picks another one. Save it here." },
      { name: "currencies", type: 'CurrencyCode[]', description: "Which currencies to offer, in order. Defaults to all of them." },
      { name: "note", type: 'ReactNode', description: "A line under the list, such as whether choosing converts money." },
      { name: "trigger", type: '"pill" | "bar" | "icon" | "row"', default: '"pill"', options: ["pill", "bar", "icon", "row"], description: "Button style: filled pill, plain for strips, mark only for tight spaces, or a full width settings row." },
      { name: "align", type: '"start" | "center" | "end"', default: '"end"', description: "Which edge of the button the menu lines up with." },
      { name: "experience", type: '"app" | "website"', default: '"app"', description: "An app opens a bottom sheet on phones; a website keeps the menu." },
      { name: "disabled", type: 'boolean', default: 'false', description: "Stops the menu opening." },
      { name: "className", type: 'string', description: "Extra classes merged onto the button." },
    ],
    usage: `"use client"

import { CurrencySwitcher } from "@/components/ui/currency-switcher"

export function Demo() {
  return <CurrencySwitcher currencies={["NGN", "USD", "BTC"]} onValueChange={(code) => console.log(code)} />
}`,
  },
  {
    name: "Location switcher",
    href: "/components/locationswitcher",
    category: "core",
    isNew: true,
    registry: "location-switcher",
    description: "A menu for choosing a country and area, with search and an optional current location lookup.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/location-switcher.tsx`,
    dependencies: [{ name: "radix-ui" }, { name: "@worldstreet/icons" }, { name: "country-flag-icons" }],
    interaction:
      "Opens a menu on larger screens and a bottom sheet on phones. Picking a country with areas opens them, with the whole country as the first choice. Searching from the first step finds countries and areas. A failed or blocked lookup says why and leaves the list usable.",
    props: [
      { name: "value", type: "Location | null", description: "The chosen country and area, when you control it." },
      { name: "defaultValue", type: "Location | null", default: "null", description: "The starting place when you do not." },
      { name: "onValueChange", type: "(location: Location) => void", description: "Called when someone picks another place. Save it here." },
      { name: "locations", type: "Place[]", description: "The countries and areas to offer. Defaults to LOCATIONS." },
      { name: "onDetect", type: "() => Promise<Location>", description: "Your current location lookup. The option only shows when you pass it." },
      { name: "label", type: "string", default: "\"Location\"", description: "The menu title and the button's accessible name." },
      { name: "prefix", type: "string", description: "Words before the chosen place, such as Deliver to." },
      { name: "placeholder", type: "string", default: "\"Choose location\"", description: "Button text before anything is chosen." },
      { name: "note", type: "ReactNode", description: "A line under the list." },
      { name: "trigger", type: '"pill" | "bar" | "icon" | "row"', default: '"pill"', options: ["pill", "bar", "icon", "row"], description: "Button style: filled pill, plain for strips, mark only for tight spaces, or a full width settings row." },
      { name: "align", type: "\"start\" | \"center\" | \"end\"", default: "\"end\"", description: "Which edge of the button the menu lines up with." },
      { name: "experience", type: "\"app\" | \"website\"", default: "\"app\"", description: "An app opens a bottom sheet on phones; a website keeps the menu." },
      { name: "disabled", type: "boolean", default: "false", description: "Stops the menu opening." },
      { name: "className", type: "string", description: "Extra classes merged onto the button." },
    ],
    usage: `"use client"

import { LocationSwitcher } from "@/components/ui/location-switcher"

export function Demo() {
  return <LocationSwitcher prefix="Deliver to" onValueChange={(location) => console.log(location)} />
}`,
  },
  {
    name: "Region switcher",
    href: "/components/regionswitcher",
    category: "core",
    isNew: true,
    registry: "region-switcher",
    description: "One button for location, language and currency together.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/region-switcher.tsx`,
    dependencies: [{ name: "radix-ui" }, { name: "@worldstreet/icons" }],
    interaction:
      "The button sums up the current choices. It opens a list of settings, and each one opens its own searchable list. Phones use bottom sheets.",
    props: [
      { name: "sections", type: "RegionSection[]", default: "[\"location\", \"language\", \"currency\"]", description: "Which settings to show, in order." },
      { name: "trigger", type: "\"pill\" | \"bar\" | \"icon\"", default: "\"pill\"", description: "Button style: filled pill, plain for strips, or globe only." },
      { name: "location, language, currency", type: "Location, LanguageCode, CurrencyCode", description: "The current choices, when you control them." },
      { name: "onLocationChange, onLanguageChange, onCurrencyChange", type: "functions", description: "Called with each new choice. Save it here." },
      { name: "locations, languages, currencies", type: "arrays", description: "What to offer in each list." },
      { name: "onDetect", type: "() => Promise<Location>", description: "Your current location lookup." },
      { name: "currencyNote", type: "ReactNode", description: "A line under the currency list." },
      { name: "align", type: "\"start\" | \"center\" | \"end\"", default: "\"end\"", description: "Which edge of the button the menu lines up with." },
      { name: "experience", type: "\"app\" | \"website\"", default: "\"app\"", description: "An app opens bottom sheets on phones; a website keeps menus." },
      { name: "className", type: "string", description: "Extra classes merged onto the button." },
    ],
    usage: `"use client"

import { RegionSwitcher } from "@/components/ui/region-switcher"

export function Demo() {
  return <RegionSwitcher onCurrencyChange={(code) => console.log(code)} />
}`,
  },
  {
    name: "Rating",
    href: "/components/rating",
    category: "core",
    isNew: true,
    registry: "rating",
    description: "A row of stars that shows a score, or lets someone give one.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/rating.tsx`,
    dependencies: [{ name: "@worldstreet/icons" }, { name: "class-variance-authority" }],
    interaction:
      "Stars fill in gold up to the score, including part of a star for a score like 4.6. When editable, hovering previews a score and clicking sets it. From the keyboard it is one tab stop: the arrow keys, Home and End move between stars and select them.",
    props: [
      {
        name: "rating",
        type: "number",
        required: true,
        description: "The score to show. Decimals fill part of a star.",
      },
      {
        name: "maxRating",
        type: "number",
        default: "5",
        description: "Number of stars.",
      },
      {
        name: "size",
        type: '"sm" | "default" | "lg"',
        default: '"default"',
        options: ["sm", "default", "lg"],
        description: "Star size: 12, 16 or 20px.",
      },
      {
        name: "showValue",
        type: "boolean",
        default: "false",
        description: "Shows the score as a number after the stars.",
      },
      {
        name: "editable",
        type: "boolean",
        default: "false",
        description: "Turns the stars into a radio group someone can pick a score from.",
      },
      {
        name: "onRatingChange",
        type: "(rating: number) => void",
        description: "Called with the picked score when editable.",
      },
      {
        name: "label",
        type: "string",
        default: '"Rating"',
        description: "Accessible name of the radio group when editable. Read-only stars announce the score instead.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes merged onto the root.",
      },
    ],
    usage: `"use client"

import { useState } from "react"
import { Rating } from "@/components/ui/rating"

export function Demo() {
  const [score, setScore] = useState(0)

  return (
    <>
      <Rating rating={4.6} showValue />
      <Rating rating={score} editable onRatingChange={setScore} label="Rate your delivery" />
    </>
  )
}`,
    credits: ["Restyled from ReUI"],
  },
  {
    name: "Aspect ratio",
    href: "/components/aspectratio",
    category: "core",
    isNew: true,
    registry: "aspect-ratio",
    description: "A frame that keeps an image or video at a fixed shape as its width changes.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/aspect-ratio.tsx`,
    interaction:
      "The frame grows and shrinks with its container and keeps its shape. An image or video inside fills it and is cropped to fit, with a grey fill while it loads.",
    props: [
      {
        name: "ratio",
        type: "number",
        default: "1",
        description: "Width divided by height, for example 16 / 9. A class like @lg:aspect-square can change it at a container or screen size.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes merged onto the frame, such as a radius.",
      },
    ],
    usage: `import { AspectRatio } from "@/components/ui/aspect-ratio"

export function Demo() {
  return (
    <AspectRatio ratio={16 / 9} className="rounded-panel">
      <img src="/product.webp" alt="Black over-ear headphones" />
    </AspectRatio>
  )
}`,
    credits: ["Restyled from shadcn/ui"],
  },
  {
    name: "Carousel",
    href: "/components/carousel",
    category: "core",
    isNew: true,
    registry: "carousel",
    description: "A row of slides that people swipe, drag or step through with arrow buttons.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/carousel.tsx`,
    dependencies: [{ name: "embla-carousel-react" }, { name: "@worldstreet/icons" }],
    interaction:
      "Swipe or drag the slides, or use the previous and next buttons, which turn off at either end. With focus inside, the arrow keys move one step. Slides jump instead of sliding for people who prefer reduced motion.",
    props: [
      {
        name: "opts",
        type: "EmblaOptionsType",
        description: "Embla options, such as align: \"start\", loop, or slidesToScroll: \"auto\" to move a whole view at a time.",
      },
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        default: '"horizontal"',
        description: "Direction the slides run. Vertical turns the buttons and uses the up and down keys.",
      },
      {
        name: "setApi",
        type: "(api: CarouselApi) => void",
        description: "Hands you the Embla API, to read the current slide or move to one.",
      },
      {
        name: "plugins",
        type: "EmblaPluginType[]",
        description: "Embla plugins, such as autoplay.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes merged onto the root. Set a slide's width with a basis class on CarouselItem, such as basis-1/3.",
      },
    ],
    usage: `import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

export function Demo() {
  return (
    <Carousel opts={{ align: "start" }} aria-label="Categories" className="grid gap-6">
      <CarouselContent>
        {["Phones", "Fashion", "Beauty", "Home"].map((name) => (
          <CarouselItem key={name} className="basis-1/2">
            <div className="rounded-card border p-8">{name}</div>
          </CarouselItem>
        ))}
      </CarouselContent>
      {/* the buttons can sit anywhere inside Carousel */}
      <div className="flex justify-end gap-2">
        <CarouselPrevious />
        <CarouselNext />
      </div>
    </Carousel>
  )
}`,
    credits: ["Restyled from shadcn/ui"],
  },
  {
    name: "Navigation menu",
    href: "/components/navigationmenu",
    category: "core",
    isNew: true,
    registry: "navigation-menu",
    description: "A row of site links whose items can open a panel of more links.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/navigation-menu.tsx`,
    dependencies: [{ name: "radix-ui" }, { name: "@worldstreet/icons" }, { name: "class-variance-authority" }],
    interaction:
      "Point at an item, or click it, to open its panel; moving to the next item swaps the panel in place. Arrow keys move between items, Enter or Space opens one, and Escape or a click outside closes it. Panels fade in, and stay still for people who prefer reduced motion.",
    props: [
      {
        name: "openOnClick",
        type: "boolean",
        default: "false",
        description: "Opens panels on click only, not on hover. Suits a long strip where the pointer crosses many items.",
      },
      {
        name: "variant",
        type: '"default" | "line"',
        default: '"default"',
        description: "default gives each item a pill that turns gray on hover. line is styled like the line tabs: muted labels that brighten on hover or when open; only the current page turns the label, icon and underline brand gold. No caret.",
      },
      {
        name: "viewport",
        type: "boolean",
        default: "true",
        description: "Shows panels in one shared frame under the whole menu. Turn it off to drop each panel under its own item.",
      },
      {
        name: "viewportClassName",
        type: "string",
        description: "Extra classes for the shared frame, such as md:w-full for a panel as wide as the menu.",
      },
      {
        name: "NavigationMenuLink variant",
        type: '"default" | "trigger"',
        default: '"default"',
        description: "trigger styles a top-level link to match the triggers beside it.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes merged onto the root.",
      },
    ],
    usage: `import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"

export function Demo() {
  return (
    <NavigationMenu aria-label="Product">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Pay</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="/send">Send money</NavigationMenuLink>
            <NavigationMenuLink href="/bills">Pay bills</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="/pricing" variant="trigger">
            Pricing
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}`,
    credits: ["Restyled from shadcn/ui"],
  },
  {
    name: "Platform Rail",
    href: "/components/platformrail",
    category: "labs",
    isNew: true,
    registry: "platform-rail",
    description: "An app frame with a strip of favorite WorldStreet platforms beside a rounded page.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/platform-rail.tsx`,
    dependencies: [{ name: "radix-ui" }, { name: "@worldstreet/icons" }],
    interaction:
      "The avatar at the top opens the universal WorldStreet dashboard. Choose a platform in the strip to open it in the same tab; its name shows on hover or focus. The plus button adds or removes favorites, and the arrow at the bottom closes the strip, leaving a tab on the right edge that opens it again. The page scrolls inside the rounded panel. Below 768px the frame and strip are hidden and the page fills the screen, so offer the Platform Switcher there.",
    props: [
      {
        name: "children",
        type: "React.ReactNode",
        description: "The page shown inside the rounded panel.",
      },
      {
        name: "hrefs",
        type: "Partial<Record<PlatformId, string>>",
        default: "the live WorldStreet addresses",
        description: "Overrides addresses. A platform with no address is not shown.",
      },
      {
        name: "account",
        type: "{ name: string; href?: string; image?: string }",
        required: true,
        description: "The signed-in person. href overrides the dashboard address; without an image their initials show.",
      },
      {
        name: "current",
        type: "PlatformId",
        description: "The platform the person is on. It is highlighted, and choosing it does nothing.",
      },
      {
        name: "badges",
        type: "Partial<Record<PlatformId, number>>",
        description: "New item count per platform. Zero is hidden and anything above 99 shows as 99+.",
      },
      {
        name: "defaultFavorites",
        type: "PlatformId[]",
        default: "every platform",
        description: "Favorites on first render when you don't control them.",
      },
      {
        name: "favorites",
        type: "PlatformId[]",
        description: "Controlled favorites, in the order shown; pair it with onFavoritesChange.",
      },
      {
        name: "onFavoritesChange",
        type: "(favorites: PlatformId[]) => void",
        description: "Called after an edit. Save the list to the person's account.",
      },
      {
        name: "defaultCollapsed",
        type: "boolean",
        default: "false",
        description: "Starts with the strip hidden when you don't control it.",
      },
      {
        name: "collapsed",
        type: "boolean",
        description: "Controlled hidden state; pair it with onCollapsedChange.",
      },
      {
        name: "onCollapsedChange",
        type: "(collapsed: boolean) => void",
        description: "Called when the strip is hidden or shown.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes merged onto the frame, which is a full screen tall by default.",
      },
    ],
    usage: `import { PlatformRail } from "@/components/ui/platform-rail"

export function Demo() {
  return (
    <PlatformRail
      account={{ name: "Ada Obi", image: "/ada.jpg" }}
      current="forex"
    >
      <main>Your page</main>
    </PlatformRail>
  )
}`,
  },
  {
    name: "Platform Switcher",
    href: "/components/platformswitcher",
    category: "labs",
    isNew: true,
    registry: "platform-switcher",
    description: "A menu of every WorldStreet platform, so people can switch between them in the same window.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/platform-switcher.tsx`,
    dependencies: [{ name: "radix-ui" }, { name: "@worldstreet/icons" }],
    interaction:
      "The button is a grid of dots, with the platform you are on beside it. A red dot on it means another platform has something new. Press it to see your account, your favorite platforms and the rest; the account row opens the WorldStreet dashboard and choosing one opens it in the same tab. The pencil turns on editing, where selecting a platform adds it to or removes it from your favorites. The platform you are on is highlighted and each count shows what is new. App experiences use a bottom sheet below 768px.",
    props: [
      {
        name: "hrefs",
        type: "Partial<Record<PlatformId, string>>",
        default: "the live WorldStreet addresses",
        description: "Overrides addresses. A platform with no address is not shown.",
      },
      {
        name: "account",
        type: "{ name: string; href?: string; image?: string }",
        description: "The signed-in person, shown above the platforms. href overrides the dashboard address; without an image their initials show.",
      },
      {
        name: "current",
        type: "PlatformId",
        description: "The platform the person is on. It shows on the button and is highlighted; choosing it only closes the menu.",
      },
      {
        name: "badges",
        type: "Partial<Record<PlatformId, number>>",
        description: "New item count per platform. Zero is hidden and anything above 99 shows as 99+.",
      },
      {
        name: "defaultFavorites",
        type: "PlatformId[]",
        default: "every platform",
        description: "Favorites on first render when you don't control them.",
      },
      {
        name: "favorites",
        type: "PlatformId[]",
        description: "Controlled favorites, in the order shown; pair it with onFavoritesChange.",
      },
      {
        name: "onFavoritesChange",
        type: "(favorites: PlatformId[]) => void",
        description: "Called after an edit. Save the list to the person's account so it follows them across platforms.",
      },
      {
        name: "experience",
        type: '"app" | "website"',
        default: '"app"',
        description: "A website keeps the popover on phones; an app uses a bottom sheet.",
      },
      {
        name: "align",
        type: '"start" | "center" | "end"',
        default: '"end"',
        description: "How the popover lines up with the button.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes merged onto the button. Other button props go there too.",
      },
    ],
    usage: `import { PlatformSwitcher } from "@/components/ui/platform-switcher"

export function Demo() {
  return (
    <PlatformSwitcher
      account={{ name: "Ada Obi" }}
      current="forex"
      badges={{ crypto: 3 }}
    />
  )
}`,
  },
  {
    name: "Sheet",
    href: "/components/sheet",
    category: "core",
    isNew: true,
    registry: "sheet",
    description: "A panel that slides in from an edge of the screen over the page.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/sheet.tsx`,
    dependencies: [{ name: "radix-ui" }, { name: "@worldstreet/icons" }],
    interaction:
      "The panel slides in over a dimmed page and keeps focus inside until it closes. Close it with the × button, Escape, or a click on the dimmed page. It appears and disappears without sliding for people who prefer reduced motion.",
    props: [
      {
        name: "side",
        type: '"left" | "right" | "top" | "bottom"',
        default: '"right"',
        description: "On SheetContent. The edge the panel slides in from. Side panels are three quarters of the screen wide, up to 384px.",
      },
      {
        name: "showCloseButton",
        type: "boolean",
        default: "true",
        description: "On SheetContent. Shows the × button in the top corner.",
      },
      {
        name: "open",
        type: "boolean",
        description: "On Sheet. Controlled open state; pair it with onOpenChange.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes merged onto the part it is passed to.",
      },
    ],
    usage: `import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export function Demo() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open filters</Button>
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>Filters</SheetTitle>
          <SheetDescription>Narrow the results to what you need.</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  )
}`,
    credits: ["Restyled from shadcn/ui"],
  },
  {
    name: "Accordion",
    href: "/components/accordion",
    category: "core",
    isNew: true,
    registry: "accordion",
    description: "A stack of headings that each show or hide the content under them.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/accordion.tsx`,
    dependencies: [{ name: "radix-ui" }, { name: "@worldstreet/icons" }],
    interaction:
      "Click a heading, or press Enter or Space on it, to open or close its section; the caret flips to match. Arrow keys move between headings. Sections open without sliding for people who prefer reduced motion.",
    props: [
      {
        name: "type",
        type: '"single" | "multiple"',
        required: true,
        description: "single keeps one section open at a time; multiple lets any number stay open.",
      },
      {
        name: "collapsible",
        type: "boolean",
        default: "false",
        description: "With type single, lets the open section close so none is open.",
      },
      {
        name: "defaultValue",
        type: "string | string[]",
        description: "Value of the section, or sections, open at first.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes merged onto the part it is passed to.",
      },
    ],
    usage: `import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export function Demo() {
  return (
    <Accordion type="single" collapsible>
      <AccordionItem value="paid">
        <AccordionTrigger>When does the seller get paid?</AccordionTrigger>
        <AccordionContent>After you confirm the order arrived as described.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}`,
    credits: ["Restyled from shadcn/ui"],
  },
  {
    name: "Progress",
    href: "/components/progress",
    category: "core",
    isNew: true,
    registry: "progress",
    description: "A bar that shows how far along something is.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/progress.tsx`,
    dependencies: [{ name: "radix-ui" }, { name: "class-variance-authority" }],
    interaction:
      "The bar fills from the left as the value grows and slides to each new value, or jumps there for people who prefer reduced motion. Screen readers hear the value as a percentage.",
    props: [
      { name: "value", type: "number", description: "How far along, from 0 to max." },
      { name: "max", type: "number", default: "100", description: "The value that fills the bar." },
      { name: "size", type: '"sm" | "default" | "lg"', default: '"default"', description: "Bar height: 4, 8 or 12px." },
      { name: "tone", type: '"brand" | "success" | "neutral"', default: '"brand"', description: "Fill colour. success marks a goal reached; neutral suits quiet, secondary bars." },
      { name: "aria-label", type: "string", description: "What the bar measures, when no visible label names it." },
    ],
    usage: `import { Progress } from "@/components/ui/progress"

export function Demo() {
  return <Progress value={70} aria-label="Progress to free delivery" />
}`,
    credits: ["Restyled from shadcn/ui"],
  },
  {
    name: "Select",
    href: "/components/select",
    category: "core",
    isNew: true,
    registry: "select",
    description: "A button that opens a list to pick one option from.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/select.tsx`,
    dependencies: [{ name: "radix-ui" }, { name: "@worldstreet/icons" }, { name: "class-variance-authority" }],
    interaction:
      "Click the field, or press Enter, Space or an arrow key, to open the list under it. Arrow keys move through options and typing jumps to a match; Enter picks one and a check marks it. Escape or a click outside closes the list without a change.",
    props: [
      { name: "value", type: "string", description: "On Select. The chosen option; pair it with onValueChange, or use defaultValue." },
      { name: "size", type: '"sm" | "default" | "lg"', default: '"default"', description: "On SelectTrigger. Matches the Input heights, so a select and a field line up in a row." },
      { name: "placeholder", type: "string", description: "On SelectValue. Shown in muted text until something is picked." },
      { name: "align", type: '"start" | "center" | "end"', default: '"start"', description: "On SelectContent. Which edge of the field the list lines up with." },
      { name: "disabled", type: "boolean", description: "On SelectItem. Shows the option but stops it being picked." },
    ],
    usage: `import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function Demo() {
  return (
    <Select defaultValue="recent">
      <SelectTrigger aria-label="Sort">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="recent">Most recent</SelectItem>
        <SelectItem value="price">Lowest price</SelectItem>
      </SelectContent>
    </Select>
  )
}`,
    credits: ["Restyled from shadcn/ui"],
  },
  {
    name: "Toggle group",
    href: "/components/togglegroup",
    category: "core",
    isNew: true,
    registry: "toggle-group",
    description: "A set of buttons where one, or several, can be switched on.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/toggle-group.tsx`,
    dependencies: [{ name: "radix-ui" }, { name: "class-variance-authority" }],
    interaction:
      "Click an option to switch it on. In a single group the others switch off; in a multiple group each one toggles on its own. Tab reaches the group once and arrow keys move between options. A switched-on chip gets a gold outline and tint; a switched-on tile gets a 2px gold frame.",
    props: [
      { name: "type", type: '"single" | "multiple"', required: true, description: "single keeps one option on, like a size picker; multiple lets any number be on." },
      { name: "variant", type: '"chip" | "tile"', default: '"chip"', description: "chip is a pill with a label. tile is a square frame for a picture, such as a colour shown as a photo." },
      { name: "size", type: '"sm" | "default" | "lg"', default: '"default"', description: "Chips are 24, 32 or 40px tall; tiles are 40, 48 or 64px square." },
      { name: "value", type: "string | string[]", description: "The option, or options, switched on; pair it with onValueChange, or use defaultValue." },
      { name: "disabled", type: "boolean", description: "On ToggleGroupItem. Shows the option but stops it being picked, for example a sold-out size." },
    ],
    usage: `import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export function Demo() {
  return (
    <ToggleGroup type="single" defaultValue="25" aria-label="Size">
      <ToggleGroupItem value="20">20 L</ToggleGroupItem>
      <ToggleGroupItem value="25">25 L</ToggleGroupItem>
      <ToggleGroupItem value="30" disabled>30 L</ToggleGroupItem>
    </ToggleGroup>
  )
}`,
    credits: ["Restyled from shadcn/ui"],
  },
  {
    name: "Number field",
    href: "/components/numberfield",
    category: "core",
    isNew: true,
    registry: "number-field",
    description: "A whole-number field with minus and plus buttons.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/number-field.tsx`,
    dependencies: [{ name: "@worldstreet/icons" }, { name: "class-variance-authority" }],
    interaction:
      "Press minus or plus, or type a number and leave the field or press Enter. Up and down arrows step by one, Page Up and Page Down by ten, Home and End jump to the limits. A number outside the limits snaps back inside them, and the button at a limit turns off.",
    props: [
      { name: "value", type: "number", description: "Controlled value; pair it with onValueChange, or use defaultValue." },
      { name: "min", type: "number", default: "0", description: "Lowest value allowed." },
      { name: "max", type: "number", description: "Highest value allowed. No limit when left out." },
      { name: "step", type: "number", default: "1", description: "How much each press or arrow key changes the value." },
      { name: "size", type: '"sm" | "default" | "lg"', default: '"default"', description: "Matches the Input heights: 32, 40 or 48px." },
      { name: "label", type: "string", description: "Accessible name when no Label points at the field's id." },
    ],
    usage: `import { NumberField } from "@/components/ui/number-field"

export function Demo() {
  return <NumberField min={1} max={10} defaultValue={1} label="Quantity" />
}`,
    credits: ["Restyled from ReUI"],
  },
  {
    name: "Timeline",
    href: "/components/timeline",
    category: "core",
    isNew: true,
    registry: "timeline",
    description: "A list of steps that shows which are done, which is current and which are next.",
    source: `${REGISTRY_HOMEPAGE}/blob/main/components/ui/timeline.tsx`,
    dependencies: [{ name: "@worldstreet/icons" }],
    interaction:
      "Finished steps show a gold disc with a check and a gold line to the next step. The current step has a gold ring and screen readers hear it as the current step. Steps still to come are muted.",
    props: [
      { name: "value", type: "number", default: "0", description: "On Timeline. The current step. Steps before it are done; set it past the last step to show everything done." },
      { name: "orientation", type: '"vertical" | "horizontal"', default: '"vertical"', description: "On Timeline. Which way the steps run." },
      { name: "step", type: "number", required: true, description: "On TimelineItem. This item's place, counting from 1." },
      { name: "indicator", type: "ReactNode", description: "On TimelineItem. An icon for the step's marker. The step number shows when it is left out." },
    ],
    usage: `import {
  Timeline,
  TimelineDate,
  TimelineItem,
  TimelineTitle,
} from "@/components/ui/timeline"

export function Demo() {
  return (
    <Timeline value={2} aria-label="Order progress">
      <TimelineItem step={1}>
        <TimelineTitle>Paid</TimelineTitle>
        <TimelineDate>27 Nov, 09:14</TimelineDate>
      </TimelineItem>
      <TimelineItem step={2}>
        <TimelineTitle>Shipped</TimelineTitle>
      </TimelineItem>
      <TimelineItem step={3}>
        <TimelineTitle>Delivered</TimelineTitle>
      </TimelineItem>
    </Timeline>
  )
}`,
    credits: ["Restyled from ReUI"],
  },
  {
    name: "Product card",
    href: "/patterns/product-card-01",
    category: "patterns",
    isNew: true,
    registry: "product-card-01",
    description: "A storefront product card that adapts to the space it is given.",
    source: `${REGISTRY_HOMEPAGE}/tree/main/components/patterns/product-card-01`,
    dependencies: [{ name: "@worldstreet/icons" }, { name: "radix-ui" }],
    interaction:
      "The square photo carries the discount, a heart to save the product and a plus to add it to the cart. Under it are the title, the price with the original struck through beside it, then one line for condition, rating and distance. When there is a size or colour to pick, the plus asks first, in a sheet on a phone or a popover from 768px, and adds once everything is chosen. Sold-out choices are struck through. When the card links to a product, clicking anywhere outside the buttons opens it. From 512px wide the card turns into a row with the photo on the left.",
    props: [
      {
        name: "layout",
        type: '"auto" | "small" | "medium" | "large" | "compact-row" | "wide-row"',
        default: '"auto"',
        options: ["auto", "small", "medium", "large", "compact-row", "wide-row"],
        description:
          "auto stacks the photo over the text and turns into a row from 512px, with a larger photo from 576px. The other values fix one layout; small leaves out the original price and review count.",
      },
      {
        name: "appearance",
        type: '"plain" | "surface"',
        default: '"plain"',
        options: ["plain", "surface"],
        description:
          "plain has no box: the rounded square photo gives the card its shape and the text sits 12px under it. surface fills the whole card, with no border; use it only when a product has to read as one object. Rows are plain too: the tile sits beside the text. In a grid of plain cards, put more space between rows than between columns (gap-x-stack-grid gap-y-stack-lg).",
      },
      {
        name: "title",
        type: "string",
        required: true,
        description: "Product name, clamped to two lines.",
      },
      {
        name: "image",
        type: "{ src: string; alt: string }",
        required: true,
        description: "Product photo, cropped to a square.",
      },
      {
        name: "price",
        type: "number",
        required: true,
        description: "Current price.",
      },
      {
        name: "originalPrice",
        type: "number",
        description: "Price before the discount. When it is higher than price, a percent-off badge appears on the photo and the original is struck through beside the price.",
      },
      {
        name: "href",
        type: "string",
        description: "Product page. Makes the whole card a link, apart from its buttons.",
      },
      {
        name: "currency",
        type: "string",
        default: '"USD"',
        description: "ISO 4217 code for every price.",
      },
      {
        name: "locale",
        type: "string",
        default: '"en-US"',
        description: "Locale for prices and the review count.",
      },
      {
        name: "rating",
        type: "number",
        description: "Average rating out of 5, shown as one star and the figure to one decimal place.",
      },
      {
        name: "reviewCount",
        type: "number",
        description: "Number of reviews shown beside the rating.",
      },
      {
        name: "distance",
        type: "string",
        description: "Seller distance, for example \"448km away\".",
      },
      {
        name: "condition",
        type: "string",
        description: "State of the item, such as \"Used\", shown before the rating.",
      },
      {
        name: "options",
        type: "{ name: string; values: { value: string; label?: string; disabled?: boolean }[] }[]",
        description: "Choices such as colour and size. One value is filled in for the shopper; two or more make the plus ask before adding.",
      },
      {
        name: "wishlisted",
        type: "boolean",
        description: "Controlled wishlist state. Leave it out and use defaultWishlisted to let the card manage it.",
      },
      {
        name: "onWishlistChange",
        type: "(wishlisted: boolean) => void",
        description: "Called when the heart is pressed.",
      },
      {
        name: "onAddToCart",
        type: "(selection: Record<string, string>) => void",
        description: "Called with the value picked for each option.",
      },
      {
        name: "unavailable",
        type: "string",
        description: "Turns quick add off and names the reason, such as \"Sale ended\".",
      },
      {
        name: "children",
        type: "React.ReactNode",
        description: "Extra lines under the details, such as a stock bar.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes merged onto the card.",
      },
    ],
    usage: `"use client"

import { ProductCard } from "@/components/patterns/product-card-01/product-card"

export function Demo() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <ProductCard
        title="Wireless Over-Ear Headphones"
        href="/products/headphones"
        image={{ src: "/headphones.webp", alt: "Black over-ear headphones" }}
        price={399.99}
        originalPrice={799.99}
        rating={4.6}
        reviewCount={623}
        options={[{ name: "Colour", values: [{ value: "Black" }, { value: "Silver" }] }]}
        onAddToCart={(selection) => console.log(selection)}
      />
    </div>
  )
}`,
  },
  {
    name: "Category card",
    href: "/patterns/category-card-01",
    category: "patterns",
    isNew: true,
    registry: "category-card-01",
    description: "A full-bleed photo card that promotes a product or collection.",
    source: `${REGISTRY_HOMEPAGE}/tree/main/components/patterns/category-card-01`,
    dependencies: [{ name: "@worldstreet/icons" }],
    interaction:
      "The photo fills the card, with a label at the top and the title (up to two lines), a short line, an optional starting price and one button at the bottom. Clicking anywhere on the card follows its link, and the photo zooms in slightly on hover unless you prefer reduced motion. Text and padding grow with the card: larger from 288px, 320px and 384px wide. The card stays dark in both themes so its text reads on the photo.",
    props: [
      {
        name: "title",
        type: "string",
        required: true,
        description: "Category or collection name, clamped to two lines.",
      },
      {
        name: "image",
        type: "{ src: string; alt: string }",
        required: true,
        description: "Photo, cropped to fill the card. A portrait photo with the subject near the top works best.",
      },
      {
        name: "href",
        type: "string",
        required: true,
        description: "Where the card and its button lead.",
      },
      {
        name: "eyebrow",
        type: "string",
        description: "Short label in the top corner, such as \"New arrival\".",
      },
      {
        name: "description",
        type: "string",
        description: "One line under the title.",
      },
      {
        name: "price",
        type: "number",
        description: "Lowest price in the category, shown under a \"From\" label beside the button, in whole units. Leave it out to show the button alone.",
      },
      {
        name: "action",
        type: "string",
        default: '"Shop now"',
        description: "Button label. Screen readers hear it with the title.",
      },
      {
        name: "currency",
        type: "string",
        default: '"USD"',
        description: "ISO 4217 code for the price.",
      },
      {
        name: "locale",
        type: "string",
        default: '"en-US"',
        description: "Locale for the price.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes merged onto the card. Set the width here or with the grid around it; the height follows a 4:5 ratio.",
      },
    ],
    usage: `import { CategoryCard } from "@/components/patterns/category-card-01/category-card"

export function Demo() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <CategoryCard
        eyebrow="New arrival"
        title="Washed denim overshirt"
        description="Soft wash. Wear it open or buttoned."
        image={{ src: "/denim-shirt.webp", alt: "Man in a denim overshirt" }}
        href="/collections/denim"
        action="Shop denim"
      />
      <CategoryCard
        eyebrow="Trending"
        title="Leather biker jacket"
        image={{ src: "/leather-jacket.webp", alt: "Man in a leather jacket" }}
        href="/products/leather-jacket"
        price={256}
        action="Buy now"
      />
    </div>
  )
}`,
  },
  {
    name: "Category navigation",
    href: "/patterns/category-nav-01",
    category: "patterns",
    isNew: true,
    registry: "category-nav-01",
    description: "A store navigation bar with a two-part category menu, and a picture menu on phones.",
    source: `${REGISTRY_HOMEPAGE}/tree/main/components/patterns/category-nav-01`,
    dependencies: [{ name: "radix-ui" }, { name: "@worldstreet/icons" }],
    interaction:
      "From 768px a bar holds Categories and your other menus on the left, with service links and an end control on the right. Open Categories, marked by a menu icon: every category is on the left, and everything inside the first one is on the right, five links to a subcategory with More for the rest. Rest the mouse on another category to see inside it, and click to go there. On touch, a tap shows what is inside and See all goes there. With a keyboard, the right arrow moves into the panel and the left arrow back; Escape closes it. A long list scrolls, with All categories pinned under it. Below 768px one button opens a side panel of categories with pictures; a category opens its own screen with a banner and its groups, five links each until you ask for more.",
    props: [
      { name: "items", type: "CategoryNavItem[]", required: true, description: "The categories. Each has a label and href; add an image for its thumbnail and phone banner, and groups of links for the panel beside the list." },
      { name: "menus", type: "CategoryNavItem[]", description: "Other menus after Categories, such as offers. Their groups all show at once." },
      { name: "links", type: "CategoryNavLink[]", description: "Service links on the right, shown from 1024px." },
      { name: "accountLinks", type: "CategoryNavLink[]", description: "Account rows at the end of the phone menu, each with an optional icon." },
      { name: "end", type: "React.ReactNode", description: "A control after the links, such as location or language." },
      { name: "label", type: "string", default: '"Categories"', description: "Name of the first menu and of the navigation." },
      { name: "allHref", type: "string", description: "Page listing every category. Adds a link pinned under the list." },
      { name: "data-tone", type: '"band"', description: "Gives the bar its own tone. Use it when it sits under a primary header, so navigation reads apart from content." },
    ],
    usage: `import { CategoryNav } from "@/components/patterns/category-nav-01/category-nav"

export function Demo() {
  return (
    <CategoryNav
      data-tone="band"
      items={[
        {
          label: "Phones & Tablets",
          href: "/phones",
          image: { src: "/phones.webp", alt: "" },
          groups: [{ title: "Phones", links: [{ label: "Smartphones", href: "/phones/smart" }] }],
        },
      ]}
      menus={[{ label: "Offers", href: "/offers", groups: [] }]}
      links={[{ label: "Order status", href: "/orders" }]}
    />
  )
}

// for a phone menu button elsewhere, for example in your header:
// import { CategoryDrawer } from "@/components/patterns/category-nav-01/category-drawer"`,
  },
  {
    name: "Product gallery",
    href: "/patterns/product-gallery-01",
    category: "patterns",
    isNew: true,
    registry: "product-gallery-01",
    description: "A product's photos, one large with thumbnails to switch between them.",
    source: `${REGISTRY_HOMEPAGE}/tree/main/components/patterns/product-gallery-01`,
    dependencies: [{ name: "@worldstreet/icons" }],
    interaction:
      "Pick a thumbnail, or use the arrows on the large photo, to change it; the arrows wrap from the last photo to the first. A counter shows which photo you are on and screen readers hear each change. Thumbnails sit in a row under the photo, and move to a column on its left once the gallery is 576px wide.",
    props: [
      { name: "images", type: "{ src: string; alt: string }[]", required: true, description: "Photos in order. The first one shows first." },
      { name: "ratio", type: "number", default: "4 / 3", description: "Shape of the large photo, as width divided by height." },
      { name: "className", type: "string", description: "Extra classes merged onto the gallery." },
    ],
    usage: `import { ProductGallery } from "@/components/patterns/product-gallery-01/product-gallery"

export function Demo() {
  return (
    <ProductGallery
      images={[
        { src: "/backpack-front.webp", alt: "Backpack, front" },
        { src: "/backpack-detail.webp", alt: "Strap and buckle" },
      ]}
    />
  )
}`,
  },
  {
    name: "Buy box",
    href: "/patterns/buy-box-01",
    category: "patterns",
    isNew: true,
    registry: "buy-box-01",
    description: "The purchase panel on a product page: price, options, quantity and the buttons to buy.",
    source: `${REGISTRY_HOMEPAGE}/tree/main/components/patterns/buy-box-01`,
    dependencies: [{ name: "@worldstreet/icons" }],
    interaction:
      "Pick each option, such as colour and size; the choice shows beside the option's name, and sold-out choices are struck through and can't be picked. Set the quantity, up to what is in stock. Add to cart is the main action, with Buy now and a heart to save the item beside it. Stock turns amber at 10 or fewer, and the buttons turn off when it runs out. Delivery, pickup, protection and returns are listed at the end.",
    props: [
      { name: "title", type: "string", required: true, description: "Product name, the page's main heading." },
      { name: "price", type: "number", required: true, description: "Current price." },
      { name: "originalPrice", type: "number", description: "Price before the discount. When higher than price, it is struck through beside a percent-off badge." },
      { name: "options", type: "{ name: string; values: { value: string; label?: string; disabled?: boolean }[] }[]", description: "Choices to pick, each shown as a row of chips. The first choice that isn't disabled starts picked." },
      { name: "stock", type: "number", description: "Units left. Caps the quantity and sets the stock message." },
      { name: "perks", type: "{ icon: ReactNode; title: string; detail: string }[]", description: "Delivery, pickup, protection or returns lines at the end." },
      { name: "rating", type: "number", description: "Average rating out of 5, with reviewCount and soldCount beside it." },
      { name: "onAddToCart", type: "(selection: { options; quantity }) => void", description: "Called with the picked options and quantity. onBuyNow works the same way." },
      { name: "currency", type: "string", default: '"USD"', description: "ISO 4217 code for the prices. locale sets how they are written." },
    ],
    usage: `import { BuyBox } from "@/components/patterns/buy-box-01/buy-box"

export function Demo() {
  return (
    <BuyBox
      title="Waxed Canvas Rucksack"
      price={38500}
      originalPrice={52000}
      currency="NGN"
      locale="en-NG"
      stock={6}
      options={[{ name: "Size", values: [{ value: "20 L" }, { value: "25 L" }] }]}
      onAddToCart={(selection) => console.log(selection)}
    />
  )
}`,
  },
  {
    name: "Seller card",
    href: "/patterns/seller-card-01",
    category: "patterns",
    isNew: true,
    registry: "seller-card-01",
    description: "A summary of who sells a product, with ways to contact and follow them.",
    source: `${REGISTRY_HOMEPAGE}/tree/main/components/patterns/seller-card-01`,
    dependencies: [{ name: "@worldstreet/icons" }],
    interaction:
      "Shows the seller's name, where they are and how long they have sold, with a gold seal when they are verified; point at or focus the seal to see what it means. Three numbers sum up their record. Message opens a conversation, Follow switches to Following, and Visit shop opens their store.",
    props: [
      { name: "name", type: "string", required: true, description: "Seller or shop name, linked to href." },
      { name: "href", type: "string", required: true, description: "The seller's shop page." },
      { name: "avatar", type: "string", description: "Photo or logo. Their initials show without one." },
      { name: "verified", type: "boolean", default: "false", description: "Shows the verified seal." },
      { name: "stats", type: "{ label: string; value: string }[]", description: "Up to three figures, such as rating and reply time." },
      { name: "following", type: "boolean", description: "Controlled follow state; pair it with onFollowChange, or use defaultFollowing." },
      { name: "onMessage", type: "() => void", description: "Called by the Message button." },
    ],
    usage: `import { SellerCard } from "@/components/patterns/seller-card-01/seller-card"

export function Demo() {
  return (
    <SellerCard
      name="Kanmi Leather Works"
      href="/shops/kanmi"
      verified
      location="Yaba, Lagos"
      stats={[{ label: "Rating", value: "4.8" }]}
    />
  )
}`,
  },
  {
    name: "Reviews",
    href: "/patterns/reviews-01",
    category: "patterns",
    isNew: true,
    registry: "reviews-01",
    description: "A product's rating summary and the reviews behind it.",
    source: `${REGISTRY_HOMEPAGE}/tree/main/components/patterns/reviews-01`,
    dependencies: [{ name: "@worldstreet/icons" }],
    interaction:
      "The average score sits over a bar for each star level; click a bar to show only those reviews, and click it again or remove its chip to undo. Show only verified purchases, sort by date, helpfulness or rating, and mark a review helpful. Three reviews show at first, with more on request. The summary moves beside the list once the section is 768px wide.",
    props: [
      { name: "reviews", type: "Review[]", required: true, description: "Each has author, rating, date and body, plus an optional title, variant, verified flag and helpful count." },
      { name: "title", type: "string", default: '"Reviews"', description: "Section heading." },
      { name: "locale", type: "string", default: '"en-US"', description: "Locale for dates and counts." },
    ],
    usage: `import { Reviews } from "@/components/patterns/reviews-01/reviews"

export function Demo() {
  return (
    <Reviews
      reviews={[
        { id: "1", author: "Adaeze O.", rating: 5, date: "2026-11-24", body: "Better than the photos.", verified: true },
      ]}
    />
  )
}`,
  },
  {
    name: "Cart drawer",
    href: "/patterns/cart-drawer-01",
    category: "patterns",
    isNew: true,
    registry: "cart-drawer-01",
    description: "A side panel that lists what is in the cart and leads to checkout.",
    source: `${REGISTRY_HOMEPAGE}/tree/main/components/patterns/cart-drawer-01`,
    dependencies: [{ name: "@worldstreet/icons" }],
    interaction:
      "The cart button shows how many items are in it and opens the panel from the right. Change each item's quantity or remove it; line prices, the subtotal and the checkout button update as you go. A bar shows how close you are to free delivery and turns green once you reach it. An empty cart says so and offers a way back to shopping.",
    props: [
      { name: "items", type: "CartItem[]", required: true, description: "Each has id, title, image, price and quantity, plus an optional variant, seller and maxQuantity." },
      { name: "onQuantityChange", type: "(id: string, quantity: number) => void", required: true, description: "Called when a quantity changes." },
      { name: "onRemove", type: "(id: string) => void", required: true, description: "Called by an item's remove button." },
      { name: "freeDeliveryAt", type: "number", description: "Subtotal that earns free delivery. Shows the progress bar." },
      { name: "onCheckout", type: "() => void", description: "Called by the checkout button." },
      { name: "trigger", type: "ReactNode", description: "Replaces the default cart button." },
      { name: "currency", type: "string", default: '"USD"', description: "ISO 4217 code for every price. locale sets how they are written." },
    ],
    usage: `"use client"

import { useState } from "react"
import { CartDrawer, type CartItem } from "@/components/patterns/cart-drawer-01/cart-drawer"

export function Demo({ initial }: { initial: CartItem[] }) {
  const [items, setItems] = useState(initial)
  return (
    <CartDrawer
      items={items}
      freeDeliveryAt={150000}
      onQuantityChange={(id, quantity) =>
        setItems((list) => list.map((item) => (item.id === id ? { ...item, quantity } : item)))
      }
      onRemove={(id) => setItems((list) => list.filter((item) => item.id !== id))}
    />
  )
}`,
  },
  {
    name: "Search filters",
    href: "/patterns/search-filters-01",
    category: "patterns",
    isNew: true,
    registry: "search-filters-01",
    description: "Filters, sorting and a result count around a grid of search results.",
    source: `${REGISTRY_HOMEPAGE}/tree/main/components/patterns/search-filters-01`,
    dependencies: [{ name: "@worldstreet/icons" }],
    interaction:
      "Narrow results by price range, condition, seller rating, distance and buyer protection; each section folds away. Every filter you set shows as a chip above the results, with its own remove button and a Clear all. Sort from the menu beside the count. On wide screens the filters sit in a column on the left; on smaller screens a Filters button, with the number set, opens them in a side panel.",
    props: [
      { name: "values", type: "SearchFilterValues", required: true, description: "Current filters. Start from emptyFilters(options) and update them in onValuesChange." },
      { name: "options", type: "{ priceRange; priceStep?; conditions; ratings?; distances? }", required: true, description: "What can be filtered. The top of the price range means that price and above." },
      { name: "resultCount", type: "number", required: true, description: "How many results match, shown in the toolbar and on the panel's button." },
      { name: "sorts", type: "{ value: string; label: string }[]", required: true, description: "Sort choices; pair sort with onSortChange." },
      { name: "query", type: "string", description: "Search words, shown after the count." },
      { name: "children", type: "ReactNode", required: true, description: "The results, usually a grid of product cards. They sit in a container, so @ breakpoints such as @lg:grid-cols-2 follow the results column, not the screen." },
      { name: "currency", type: "string", default: '"USD"', description: "ISO 4217 code for the price filter. locale sets how prices and counts are written." },
    ],
    usage: `"use client"

import { useState } from "react"
import { SearchFilters, emptyFilters } from "@/components/patterns/search-filters-01/search-filters"

const OPTIONS = { priceRange: [0, 350000] as [number, number], conditions: ["New", "Used"] }

export function Demo() {
  const [filters, setFilters] = useState(() => emptyFilters(OPTIONS))
  const [sort, setSort] = useState("relevance")
  return (
    <SearchFilters
      resultCount={0}
      values={filters}
      options={OPTIONS}
      onValuesChange={setFilters}
      sorts={[{ value: "relevance", label: "Best match" }]}
      sort={sort}
      onSortChange={setSort}
    >
      {/* results */}
    </SearchFilters>
  )
}`,
  },
  {
    name: "Order tracker",
    href: "/patterns/order-tracker-01",
    category: "patterns",
    isNew: true,
    registry: "order-tracker-01",
    description: "An order's progress from payment to delivery, with what to do next.",
    source: `${REGISTRY_HOMEPAGE}/tree/main/components/patterns/order-tracker-01`,
    dependencies: [{ name: "@worldstreet/icons" }],
    interaction:
      "A badge names the order's status and a timeline shows each step with its time, the finished ones in gold. Once the order arrives, a highlighted box gives the date to check it by, with buttons to confirm and release the payment or report a problem. The item sits beside the timeline once the tracker is 768px wide.",
    props: [
      { name: "steps", type: "{ title: string; description?: string; date?: string }[]", required: true, description: "Steps in order, with ISO dates for the ones that have happened." },
      { name: "current", type: "number", required: true, description: "The current step, counting from 1. Set it past the last step for a finished order." },
      { name: "item", type: "{ title; image; quantity; price; variant? }", required: true, description: "What was ordered." },
      { name: "orderNumber", type: "string", required: true, description: "Shown in the heading. placedAt and seller fill the line under it." },
      { name: "confirmBy", type: "string", description: "ISO date the buyer must check the order by. Shows the confirm box." },
      { name: "onConfirm", type: "() => void", description: "Called by Confirm and release payment. onReport and onMessageSeller cover the other buttons." },
      { name: "currency", type: "string", default: '"USD"', description: "ISO 4217 code for the price. locale sets how dates and prices are written." },
    ],
    usage: `import { OrderTracker } from "@/components/patterns/order-tracker-01/order-tracker"

export function Demo() {
  return (
    <OrderTracker
      orderNumber="WS-48213"
      placedAt="2026-11-27T09:14:00Z"
      current={2}
      steps={[{ title: "Paid" }, { title: "Shipped" }, { title: "Delivered" }]}
      item={{ title: "Rucksack", image: { src: "/backpack.webp", alt: "Backpack" }, quantity: 1, price: 38500 }}
    />
  )
}`,
  },
  {
    name: "Hero banners",
    href: "/patterns/hero-banner-01",
    category: "patterns",
    isNew: true,
    registry: "hero-banner-01",
    description: "Large store banners in bold and calm styles for deals, sales, products, categories and sellers, with a carousel.",
    source: `${REGISTRY_HOMEPAGE}/tree/main/components/patterns/hero-banner-01`,
    dependencies: [{ name: "@worldstreet/icons" }],
    interaction:
      "Fifteen banners that stack to one column in narrow spaces. Bold ones take a tone, a solid fill paired with readable text. Wide layouts follow thirds, and an image position keeps the subject in view when cropped. The offer code copies on press, the countdown switches to an ended message at zero, and Add to cart shows adding, added and failed. The carousel has dots, arrows and pause.",
    props: [
      { name: "OfferBanner", type: "title, figure, body, action, code, terms, images, tone", description: "A discount with a code. The first of three images is large." },
      { name: "PhotoBanner", type: "eyebrow, title, body, action, image", description: "A full photo campaign." },
      { name: "CollectionBanner", type: "title, body, action, images, perk", description: "A mosaic of up to five images. The first is large." },
      { name: "CountdownBanner", type: "title, body, action, endsAt, endedTitle, endedAction", description: "A sale that ends at endsAt." },
      { name: "SpotlightBanner", type: "title, image, price, originalPrice, currency, locale, details, onAddToCart", description: "One product. Reject onAddToCart to show the failure." },
      { name: "CategoryBanner", type: "title, action, categories", description: "The first category is featured, the next three are listed." },
      { name: "SellerBanner", type: "title, action, image, benefits", description: "Why sell here." },
      { name: "SplitBanner", type: "items", description: "A lead campaign at two thirds and a second at one third." },
      { name: "DealBanner", type: "eyebrow, title, figure, body, action, terms, images, tone", description: "A huge number with cut-out products." },
      { name: "EventBanner", type: "label, date, body, action, images, tone", description: "A named sale day." },
      { name: "PriceBanner", type: "name, price, originalPrice, perk, action, terms, image, tone", description: "A price in large type." },
      { name: "ShowcaseBanner", type: "title, highlight, sticker, action, images, decor, tone", description: "A department or brand week." },
      { name: "CampaignBanner", type: "title, figure, body, action, image, tone", description: "A photo in a circle on a solid fill." },
      { name: "ProductGridBanner", type: "title, figure, code, terms, images, tone", description: "One code across three products." },
      { name: "PromoCards", type: "items", description: "Small bright offers. The first is featured." },
      { name: "BannerCarousel", type: "children, label, interval", description: "Rotates any banners, every 6000ms by default." },
    ],
    usage: `import { OfferBanner } from "@/components/patterns/hero-banner-01/hero-banners"
import { OFFER } from "@/components/patterns/hero-banner-01/hero-banner-01-data"

export function Demo() {
  return <OfferBanner {...OFFER} />
}`,
  },
  {
    name: "Strip banners",
    href: "/patterns/strip-banner-01",
    category: "patterns",
    isNew: true,
    registry: "strip-banner-01",
    description: "Slim banners for promotions, codes, notices, free delivery and carts left behind.",
    source: `${REGISTRY_HOMEPAGE}/tree/main/components/patterns/strip-banner-01`,
    dependencies: [{ name: "@worldstreet/icons" }],
    interaction:
      "Five slim banners. A promotion is one link, a code copies on press, a notice can be dismissed and free delivery progress fills as the basket grows.",
    props: [
      { name: "PromoStrip", type: "title, tagline, href, art, platform", description: "Cross-promotion. platform picks the brand color." },
      { name: "CodeStrip", type: "title, terms, code", description: "A standing offer." },
      { name: "NoticeStrip", type: "message, action, tone, onDismiss", description: "Info or warning news." },
      { name: "DeliveryStrip", type: "subtotal, threshold, action, currency, locale", description: "Progress to free delivery." },
      { name: "CartStrip", type: "count, total, images, action, currency, locale", description: "Items left in the cart." },
    ],
    usage: `import { DeliveryStrip } from "@/components/patterns/strip-banner-01/strip-banners"

export function Demo() {
  return <DeliveryStrip subtotal={20500} threshold={25000} currency="NGN" locale="en-NG" action={{ label: "Keep shopping", href: "/" }} />
}`,
  },
  {
    name: "Flash deals",
    href: "/patterns/flash-deals-01",
    category: "patterns",
    isNew: true,
    registry: "flash-deals-01",
    description: "A row of time-limited deals under a live countdown.",
    source: `${REGISTRY_HOMEPAGE}/tree/main/components/patterns/flash-deals-01`,
    dependencies: [{ name: "@worldstreet/icons" }],
    interaction:
      "A countdown ticks down every second to the end of the sale. Swipe the deals or step through them with the arrows. Each deal is a product card: discount, save and quick add on the photo, then title, price, rating and distance, with a bar of how much stock is claimed. At five or fewer the text reads Only left and turns red. Quick add switches off when a deal is all claimed or the sale ends. Clicking a deal opens it.",
    props: [
      { name: "deals", type: "FlashDeal[]", required: true, description: "Each has id, title, href, image, price, originalPrice, claimed and stock, and optionally rating, reviewCount, distance and options." },
      { name: "endsAt", type: "string", required: true, description: "ISO date and time the sale ends." },
      { name: "title", type: "string", default: '"Flash deals"', description: "Section heading." },
      { name: "href", type: "string", description: "Page with every deal. Adds a See all link." },
      { name: "onAddToCart", type: "(deal: FlashDeal, selection: Record<string, string>) => void", description: "Called by a card's plus, after any options are picked. Charge deal.price." },
      { name: "saved", type: "ReadonlySet<string>", description: "Ids of saved deals. Leave it out to let each card manage its heart." },
      { name: "onWishlistChange", type: "(deal: FlashDeal, saved: boolean) => void", description: "Called when a heart is pressed." },
      { name: "currency", type: "string", default: '"USD"', description: "ISO 4217 code for the prices. locale sets how they are written." },
    ],
    usage: `import { FlashDeals } from "@/components/patterns/flash-deals-01/flash-deals"

export function Demo() {
  return (
    <FlashDeals
      endsAt="2026-12-01T23:59:00Z"
      deals={[
        {
          id: "speaker",
          title: "Bluetooth Speaker",
          href: "/deals/speaker",
          image: { src: "/speaker.webp", alt: "Black speaker" },
          price: 18900,
          originalPrice: 32000,
          claimed: 88,
          stock: 100,
        },
      ]}
    />
  )
}`,
  },
  {
    name: "E-commerce storefront",
    href: "/templates/ecommerce-01",
    category: "templates",
    isNew: true,
    registry: "ecommerce-01",
    description: "A marketplace front page with search, category navigation, flash deals and a cart.",
    source: `${REGISTRY_HOMEPAGE}/tree/main/components/templates/ecommerce-01`,
    dependencies: [{ name: "@worldstreet/icons" }, { name: "embla-carousel-react" }, { name: "radix-ui" }, { name: "sonner" }],
    interaction:
      "Switch between desktop, tablet and mobile widths to see the page reflow, or open it in its own tab. Filter deals by department, save products and add them to the cart: a notice shows each action running, then done or not done, and a failed save goes back. Checkout shows progress and keeps the cart if it fails. The hero rotates through three offers until you pause it, and stays still for anyone who prefers reduced motion. Open Categories under the header and rest on a category to see inside it, or type in the search box for category suggestions; on a phone use the menu button. The store is light only, so it ignores a dark theme. Flash deals count down under the hero. Items you add go into a cart panel that opens from the header, where you can change quantities and see how close you are to free delivery. Browse categories in a carousel with its arrow buttons or by swiping. Product cards change layout with the space their grid gives them.",
    usage: `// installing adds app/shop/page.tsx, which renders the whole page
import { Storefront } from "@/components/templates/ecommerce-01/storefront"

export default function Page() {
  return <Storefront />
}

// products, categories, slides and footer links live in
// components/templates/ecommerce-01/ecommerce-01-data.ts`,
  },
  {
    name: "App shell",
    href: "/patterns/app-shell-01",
    category: "patterns",
    isNew: true,
    registry: "app-shell-01",
    description: "An app-style frame: bottom tabs on a phone, an icon rail on larger screens.",
    source: `${REGISTRY_HOMEPAGE}/tree/main/components/patterns/app-shell-01`,
    dependencies: [{ name: "@worldstreet/icons" }],
    interaction: "Tap a tab to switch screens: the selected icon fills in and pops. On a narrow screen the tabs sit at the bottom; wider screens show an icon rail, and labels join it at 1280px. A back button appears when the screen provides one.",
    usage: `import { AppShell } from "@/components/patterns/app-shell-01/app-shell"`,
  },
  {
    name: "Social post",
    href: "/patterns/social-post-01",
    category: "patterns",
    isNew: true,
    registry: "social-post-01",
    description: "A feed post with reply, repost, like, bookmark and share.",
    source: `${REGISTRY_HOMEPAGE}/tree/main/components/patterns/social-post-01`,
    dependencies: [{ name: "@worldstreet/icons" }],
    interaction: "Like, repost or bookmark a post: the icon fills in, pops and the count rolls. Reply and share hand the post to your own handlers. Posts are separated by space, with no card or divider.",
    usage: `import { SocialPost } from "@/components/patterns/social-post-01/social-post"`,
  },
  {
    name: "Market list",
    href: "/patterns/market-list-01",
    category: "patterns",
    isNew: true,
    registry: "market-list-01",
    description: "A price list with filters and 24-hour change.",
    source: `${REGISTRY_HOMEPAGE}/tree/main/components/patterns/market-list-01`,
    dependencies: [{ name: "@worldstreet/icons" }],
    interaction: "Filter by market type and tap a row to open it. Rows press in when tapped. Change is shown with an arrow and a sign as well as color.",
    usage: `import { MarketList } from "@/components/patterns/market-list-01/market-list"`,
  },
  {
    name: "Social app",
    href: "/templates/social-01",
    category: "templates",
    isNew: true,
    registry: "social-01",
    description: "A social feed with stories, composer, search and an app shell.",
    source: `${REGISTRY_HOMEPAGE}/tree/main/components/templates/social-01`,
    dependencies: [{ name: "@worldstreet/icons" }, { name: "radix-ui" }, { name: "sonner" }],
    interaction: "Switch screens with the tabs, post an update and watch it show as posting, then posted or not posted with your text kept, like and bookmark posts, search the feed and follow suggested accounts. Open it at phone width to see it as an app, or wider to see the rail and side panel.",
    usage: `import { SocialApp } from "@/components/templates/social-01/social-app"`,
  },
  {
    name: "Forex app",
    href: "/templates/forex-01",
    category: "templates",
    isNew: true,
    registry: "forex-01",
    description: "A trading home with balance, quick actions, markets and a trade sheet.",
    source: `${REGISTRY_HOMEPAGE}/tree/main/components/templates/forex-01`,
    dependencies: [{ name: "@worldstreet/icons" }, { name: "radix-ui" }, { name: "sonner" }],
    interaction: "Hide or show the balance, filter the markets and tap one to open the trade sheet. Choose Buy or Sell: the sheet shows where the money comes from and goes, the price, the fee and what you pay or receive, and stops a buy larger than the balance or a sell larger than your holding. An order shows as processing, then filled or not placed, with a way to try again. The Profile tab has a switch that makes the next order fail. Open it at phone width to see it as an app.",
    usage: `import { ForexApp } from "@/components/templates/forex-01/forex-app"`,
  },
];

// showpieces outside the design system are listed together under labs
const LAB_CATEGORIES: ComponentCategory[] = ["display", "navigation", "inputs", "ai"];

export const components: ComponentItem[] = allComponents.map((c) =>
  LAB_CATEGORIES.includes(c.category) ? { ...c, category: "labs" } : c,
);

export type PackageManager = "npm" | "pnpm" | "yarn" | "bun";

const PM_EXECUTORS: Record<PackageManager, string> = {
  npm: "npx",
  pnpm: "pnpm dlx",
  yarn: "yarn dlx",
  bun: "bunx --bun",
};

export const PACKAGE_MANAGERS = Object.keys(PM_EXECUTORS) as PackageManager[];

export function installCommand(
  item: ComponentItem,
  pm: PackageManager = "npm",
): string | null {
  if (!item.registry) return null;
  // @latest matters: npx otherwise picks a stale local shadcn, and github registries need 4.16+
  return `${PM_EXECUTORS[pm]} shadcn@latest add ${REGISTRY_REPO}/${item.registry}`;
}

export type ComponentSection = {
  id: string;
  label: string;
  items: ComponentItem[];
};

export const gallerySections: ComponentSection[] = [
  ...CATEGORY_ORDER.map((id) => ({
    id,
    label: CATEGORY_LABELS[id],
    items: components.filter((c) => c.category === id),
  })),
].filter((section) => section.items.length > 0);

export function activeComponent(pathname: string): ComponentItem | undefined {
  return components.find((c) => c.href === pathname);
}

export function registryComponent(name: string): ComponentItem | undefined {
  return components.find((c) => c.registry === name);
}

export function swatchProp(item?: ComponentItem): ComponentProp | undefined {
  return item?.props?.find((p) => p.control === "swatch" && p.optionColors);
}

export function cleanDefault(prop?: ComponentProp): string | undefined {
  return prop?.default?.replace(/^["']|["']$/g, "");
}
