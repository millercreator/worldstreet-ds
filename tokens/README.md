# Design tokens

WorldStreet tokens are W3C DTCG 2025.10 JSON files in this folder. Everything else is generated from them by `npm run tokens`.

| Token | Source | Generated |
| --- | --- | --- |
| [Color](#color) | `tokens/color.tokens.json` | `app/tokens.css`, `tokens/figma/dark.tokens.json`, `tokens/figma/light.tokens.json` |
| [Typography](#typography) | `tokens/typography.tokens.json` | `app/typography.css`, `tokens/figma/typography.app.tokens.json`, `tokens/figma/typography.marketing.tokens.json` |
| [Spacing](#spacing) | `tokens/spacing.tokens.json` | `app/spacing.css`, `tokens/figma/spacing.app.tokens.json`, `tokens/figma/spacing.marketing.tokens.json` |
| [Sizing](#sizing) | `tokens/sizing.tokens.json` | `app/sizing.css`, `tokens/figma/sizing.app.tokens.json`, `tokens/figma/sizing.marketing.tokens.json` |
| [Radius](#radius) | `tokens/radius.tokens.json` | `app/radius.css`, `tokens/figma/radius.tokens.json` |
| [Border width and focus](#border-width-and-focus) | `tokens/border.tokens.json` | `app/border.css`, `tokens/figma/border.tokens.json` |
| [Shadow](#shadow) | `tokens/shadow.tokens.json` | `app/shadow.css`, `tokens/figma/shadow.dark.tokens.json`, `tokens/figma/shadow.light.tokens.json` |
| [Opacity](#opacity) | `tokens/opacity.tokens.json` (scrim in `color.tokens.json`) | `app/opacity.css`, `tokens/figma/opacity.tokens.json` |
| [Motion](#motion) | `tokens/motion.tokens.json` | `app/motion.css`, `lib/motion-tokens.ts`, `tokens/figma/motion.tokens.json` |
| [Z-index](#z-index) | `tokens/z-index.tokens.json` | `app/z-index.css`, `tokens/figma/z-index.tokens.json` |
| [Breakpoint](#breakpoint) | `tokens/breakpoint.tokens.json` | `app/breakpoint.css`, `lib/breakpoints.ts`, `tokens/figma/breakpoint.tokens.json` |
| [Icons](#icons) | `size-icon-*` in `tokens/sizing.tokens.json`; styles in `lib/icon-tokens.ts` | nothing (rules checked by `scripts/tokens/icons.mjs`) |

`npm run tokens:check` verifies every generated file and every check, and runs in CI. How to use these tokens in a design is in `DESIGN.md`; projects get both through the `foundation` registry item.

## Color

WorldStreet colors live in one file: `tokens/color.tokens.json`. Everything else is generated from it.

Light is the default theme. Dark applies when `next-themes` sets the `.dark` class.

### How it works

```
tokens/color.tokens.json        source of truth (W3C DTCG 2025.10)
        │
        ├─ npm run tokens ──▶ app/tokens.css                  imported by app/globals.css
        │                 ──▶ tokens/figma/dark.tokens.json   Figma variables, dark mode
        │                 ──▶ tokens/figma/light.tokens.json  Figma variables, light mode
        │                 ──▶ 98 WCAG 2.2 AA contrast checks
        │
        └─ npm run tokens:ramps ──▶ rebuilds the palette from its anchors, then runs tokens
```

The JSON has three tiers:

| Tier | Where | Example | Used by |
| --- | --- | --- | --- |
| Primitive | `ws.color.<hue>.<step>` | `gold.500`, `zinc.950` | Semantic tokens only |
| Semantic | `theme.dark`, `theme.light` | `text-muted`, `brand-solid`, `error-text` | Components |
| Platform brand | `platformTheme.<platform>.dark`, `.light` | `brand-solid`, `focus-ring` for Forex | `data-platform` |
| Ramp settings | `$extensions["ws.ramps"]` | anchors, hue drift, chroma | `npm run tokens:ramps` |

Primitives: `gold`, `zinc`, `emerald`, `red`, `amber`, `blue`, `violet`, `orange`, plus the platform ramps below. Each has steps 50 to 950. Tailwind's default palette is turned off, so only these exist.

### Platforms

WorldStreet is a family of platforms. Each has one brand color; everything else is shared. Set `data-platform` once on the page root and `brand-*` and `focus-ring` change with it, so components stay as they are. Without it the brand is house gold.

| `data-platform` | Platform | Ramp | Signature (500) | Text on it |
| --- | --- | --- | --- | --- |
| `forex` | Forex | sky | `#33BFFF` | dark |
| `crypto` | Crypto | gold | `#EAB308` | dark |
| `vsion` | VSion | rose | `#E20055` | white |
| `worldhealth` | WorldHealth | mint | `#2EE59D` | dark |
| `worldwork` | WorldWork | coral | `#FF7058` | dark |
| `worldmeet` | WorldMeet | gold | `#EAB308` | dark |
| `studio` | Studio | magenta | `#D90092` | white |
| `arcade` | Arcade | lime | `#A3E635` | dark |
| `prediction` | Prediction | purple | `#9D3EEE` | white |
| `worldspace` | WorldSpace | cobalt | `#1E6BFF` | white |
| `xtream` | Xtream | scarlet | `#E3122A` | white |
| `shop` | WorldStore | gold | `#EAB308` | dark |
| `academy` | Academy | green | `#018437` | white |
| `tap` | Tap | leaf | `#4BC957` | dark |
| `movie` | Movie | orchid | `#E17CF1` | dark |
| `embassy` | E-Embassy | azure | `#00BAF4` | dark |

- Bright brands (dark text) hover one step lighter; deep brands (white text) hover one step darker.
- In light, bright brands are under 3:1 against the page, so edge a control that needs a boundary with `border-brand-border`.
- `bg-platform-<name>` with `text-platform-<name>-on` identifies another platform (switcher, app tile). Same in both themes. Never for text, actions or state.
- Status, money and neutrals never change per platform. Charts do: each platform has its own `chart-1` to `chart-6`, with `chart-1` in the brand color and the rest spread round the hue wheel from it. `npm run tokens:charts` rebuilds them from the brand ramp, and `npm run tokens` checks that every series shows on the page and that no two look alike.
- Xtream, VSion, WorldWork, Crypto, WorldStore, WorldMeet, Prediction, WorldSpace and Tap sit near a status hue. Status always carries words and an icon. On Xtream, VSion and WorldWork, don't place a solid destructive button beside the solid primary.
- To add a platform: pick a ramp anchor that gives 4.5:1 with white or dark text and sits well away from the others, add its ramp, `ws.platform` and `platformTheme` entries, then run `npm run tokens`.

### Commands

| Command | When |
| --- | --- |
| `npm run tokens` | After editing `color.tokens.json`. Runs on its own before `npm run dev` and `npm run build`. |
| `npm run tokens:check` | Verifies without writing. Fails if a generated file is stale or edited by hand, or if any pair fails contrast. Runs in CI. |
| `npm run tokens:ramps` | After changing an anchor, hue drift or chroma in `$extensions`. Rewrites every primitive. |

### Using colors in components

Reach for a semantic utility first. It switches with the theme.

| Need | Class |
| --- | --- |
| Page background | `bg-canvas`, `bg-canvas-subtle` |
| Cards, inputs, panels | `bg-surface-default`, `bg-surface-hover`, `bg-surface-elevated` |
| Text | `text-fg`, `text-fg-secondary`, `text-fg-muted`, `text-fg-disabled` |
| Dividers | `border-line`, `border-line-subtle` |
| Checkbox and radio borders | `border-line-control` |
| Focus | `ring-focus`, `outline-focus` |
| Primary action | `bg-brand-solid hover:bg-brand-solid-hover text-brand-on-solid` |
| Action that should not be gold (neutral accent) | `bg-inverse-solid hover:bg-inverse-solid-hover text-inverse-on-solid`, or `<Button variant="inverse">` |
| Gold text | `text-brand-text` |
| Status | `text-success-text`, `bg-error-bg-subtle`, `border-warning-border`, `bg-info-solid text-info-on-solid` |
| Money up or down | `text-gain-text`, `text-loss-text`, `bg-gain-bg-subtle` |
| Charts | `fill-chart-1` to `fill-chart-6`; the set follows `data-platform` |

Each status family (`success`, `error`, `warning`, `info`, `processing`, `dispute`) has the same seven roles: `default`, `text`, `bg-subtle`, `bg-hover`, `border`, `solid`, `on-solid`.

shadcn names (`bg-background`, `bg-primary`, `border-input`, `ring-ring`) still work. They point at the tokens above.

In CSS, use the variable: `color: var(--ws-text-muted);`.

### Do

- Edit `tokens/color.tokens.json`, then run `npm run tokens`.
- Use semantic utilities in components: `text-fg-muted`, not `text-zinc-400`.
- Use `gain` and `loss` for money changes, and always show a sign: `+2.4%`, `-₦1,200`.
- Use `border-line-control` on unchecked checkboxes and radios. Text fields are filled, with no border.
- Put `text-brand-on-solid` on gold fills. White on gold fails contrast.
- Use the inverse family (near white on dark, near black on light) when an action must stand out but gold would compete or mean the wrong thing. Put `text-inverse-on-solid` on it; both themes are checked at 4.5:1, and the fill at 3:1 against the page.
- Use `text-brand-text` for gold text. It is a darker gold in light mode so it stays readable on white.
- Add a new semantic token to both `theme.dark` and `theme.light`, then run `npm run tokens` and keep the contrast check green.
- Commit the JSON and the generated files together.

### Don't

- Don't edit `app/tokens.css` or `tokens/figma/*`. They are overwritten, and CI fails on hand edits.
- Don't write raw colors in components: no hex, `rgb()`, `hsl()`, or arbitrary values like `bg-[#EAB308]`. ESLint flags them.
- Don't use primitives in components (`bg-gold-500`, `text-zinc-400`) unless no semantic token fits. If none fits, add one.
- Don't use `neutral-*` or `gray-*`. They are temporary aliases to `zinc` and will be removed.
- Don't point a semantic token at a raw hex. It must reference a primitive, like `{ws.color.gold.500}`.
- Don't lighten `text-muted` in dark or `brand-text` in light. They pass at 4.58:1 and 4.54:1, just over the 4.5:1 line.
- Don't use `success` and `error` for money values. Use `gain` and `loss`, so they can change on their own later.
- Don't use Cryonix colors or `--cx-*` names. Cryonix is a different brand.
- Don't skip a failing contrast check. Pick a different step instead.

### Changing a color

1. Edit the reference in `tokens/color.tokens.json`, for example `"text-muted": { "$value": "{ws.color.zinc.300}" }`.
2. Run `npm run tokens`.
3. If a contrast pair fails, the script prints the pair and ratio and exits with an error. Pick another step and run it again.
4. Commit `tokens/color.tokens.json`, `app/tokens.css` and `tokens/figma/*`.

### Retuning the palette

1. Change a ramp in `$extensions["ws.ramps"].ramps`, for example its `anchor` hex or `drift`.
2. Run `npm run tokens:ramps`. Every step of every ramp is rebuilt in OKLCH and gamut-mapped to sRGB.
3. Check the contrast output, then review the site in both themes.

The anchor sits at step 500 and keeps its exact value. Brand gold is `#EAB308`.

### Figma

Import `tokens/figma/dark.tokens.json` and `tokens/figma/light.tokens.json` as two modes of one variable collection. Re-import after every token change.

### Migration status

- ESLint reports raw colors as warnings while existing components move to tokens. Once they are clean, the rule switches to `error`.
- `neutral-*` and `gray-*` aliases are removed after the same migration.
- `dispute` is an open question: general status, or product-specific.

## Typography

WorldStreet type lives in one file: `tokens/typography.tokens.json`. Everything else is generated from it.

There are two surfaces. **App** is the default: dashboards, portals, product UI. It uses Manrope for headings (`type-display`, `type-hero`, `type-section`, `type-heading-1` and `2`) and Geist for everything else. **Marketing** uses Manrope and applies inside `data-surface="marketing"`. Geist Mono is the code font on both. Components use the same `type-*` names everywhere; the surface picks the font and sizes.

```tsx
<main data-surface="marketing">
  <h1 className="type-display">Money that moves</h1>
</main>
```

### How it works

```
tokens/typography.tokens.json   source of truth (W3C DTCG 2025.10)
        │
        └─ npm run tokens ──▶ app/typography.css                             imported by app/globals.css
                          ──▶ tokens/figma/typography.app.tokens.json        Figma, app surface
                          ──▶ tokens/figma/typography.marketing.tokens.json  Figma, marketing surface
                          ──▶ 276 typography checks
```

### The scale and the grid

WorldStreet uses an 8px layout and spacing grid, so every line height is a multiple of 4px, and so is every font size except one.

Sizes follow one rule: start at 16px, multiply by 1.25 (a major third) per step, round to the nearest 4px. **14px is the one exception**, for labels, inputs and table cells where 16px is too big. Its 20px line height keeps it on the grid.

| Step | -1 | exception | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |---|---|
| 16 × 1.25ⁿ | 12.8 | | 16 | 20 | 25 | 31.25 | 39.06 | 48.83 | 61.04 | 76.29 | 95.37 | 119.21 |
| Size (px) | 12 | **14** | 16 | 20 | 24 | 32 | 40 | 48 | 60 | 76 | 96 | 120 |
| Line height (px) | 16 | 20 | 24 | 28 | 32 | 40 | 48 | 56 | 64 | 80 | 96 | 120 |
| Utility | `text-12` | `text-14` | `text-16` | `text-20` | `text-24` | `text-32` | `text-40` | `text-48` | `text-60` | `text-76` | `text-96` | `text-120` |

Exceptions are listed in `$extensions["ws.type"].scale.exceptions` with a reason. The build rejects any other size.

Utilities are named by px so they match Figma and the grid. Tailwind's default type utilities (`text-sm`, `text-2xl`, `font-bold`, `leading-relaxed` ...) are turned off and flagged by ESLint.

The JSON has two tiers:

| Tier | Where | Example | Used by |
| --- | --- | --- | --- |
| Primitive | `ws.font.family / size / weight / tracking` | `size.16`, `weight.medium` | Styles, and one-off tweaks |
| Style | `surface.app`, `surface.marketing` | `heading-1`, `body`, `label` | Components |

| Primitive | Values | Utilities |
| --- | --- | --- |
| Size | 12, 14, 16, 20, 24, 32, 40, 48, 60, 76, 96, 120 (px at default zoom, stored in rem). 96 and 120 are for campaign figures only | `text-16` |
| Weight | `light` 300, `normal` 400, `medium` 500, `semibold` 600. Nothing above semibold. | `font-medium` |
| Line height | Each size has its own grid line height (table above). `leading-none` for single-line figures; spacing steps (`leading-6` = 24px) when you need another multiple of 4. | `leading-6` |
| Tracking | `tighter` -0.04em, `tight` -0.02em, `snug` -0.01em, `normal` 0, `wide` 0.02em, `wider` 0.08em | `tracking-wide` |
| Family | `font-sans` (surface body font), `font-display` (surface heading font), `font-mono` | `font-mono` |

### Styles

Each style sets family, size, weight, line height and tracking together. Values are size/line height in px; mobile applies below 768px.

| Class | App | Marketing (Manrope) | Use for |
| --- | --- | --- | --- |
| `type-display` | 40/48, 32/40 mobile | 76/80, 48/56 mobile | Hero headline, one per page |
| `type-display-number` | 40/48, 32/40 mobile, tabular | 48/56, 40/48 mobile, light, tabular | Account balance, hero figure |
| `type-heading-1` | 32/40, 24/32 mobile | 48/56, 40/48 mobile | Page title |
| `type-heading-2` | 24/32, 20/28 mobile | 32/40, 24/32 mobile | Section title |
| `type-heading-3` | 20/28 | 24/32, 20/28 mobile | Card or panel title |
| `type-heading-4` | 16/24 | 20/28 | Sub-section, dialog title |
| `type-lead` | 20/32 | 20/32 | Intro paragraph |
| `type-body` | 16/24 | 16/28 | Reading text |
| `type-body-sm` | 14/20 | 14/20 | Table cells, dense UI text, descriptions |
| `type-label` | 14/20 medium | 14/20 medium | Buttons, inputs, nav, tabs |
| `type-label-sm` | 12/16 medium | 12/16 medium | Badges, compact controls |
| `type-caption` | 12/16 | 12/16 | Meta, timestamps, helper text |
| `type-overline` | 12/16 uppercase | 12/16 uppercase | Eyebrows, column headers |
| `type-code` | 12/20 mono | 12/20 mono | Code, hashes, addresses |

Interface text is 14px (`type-label`, `type-body-sm`) or 12px (`type-label-sm`, `type-caption`). Reading text is 16px (`type-body`).

iOS Safari zooms the page when you focus a field under 16px. On touch screens (`pointer: coarse`), `input`, `select` and `textarea` render at 16px; desktop keeps 14px. This rule is generated with the tokens.

In CSS, use the variables: `font-size: var(--ws-type-body-size);`.

### Checks

`npm run tokens` fails if any of these break:

- The sizes are exactly `round(16 × 1.25ⁿ ÷ 4) × 4`, plus the listed exceptions, each with a reason.
- Every line height, desktop and mobile, is a multiple of 4px. So is every size, except the listed exceptions.
- No weight is above 600.
- Every size is in `rem`, every tracking value in `em`.
- Every style exists on both surfaces, and every property points at a primitive.
- Reading styles (`lead`, `body`) are at least 16px with line height at least 1.5, on both surfaces and on mobile.
- No style is under 12px.

### Do

- Use a `type-*` class for text in components: `type-label`, not `text-16 font-medium`.
- Use a primitive only to adjust one property of a style: `type-body-sm font-medium`.
- Keep text on the 4px grid. If a style doesn't fit, add one to the JSON instead of overriding line height.
- Use `type-display-number` or `tabular-nums` for prices, balances and table numbers, so digits line up.
- Set `data-surface="marketing"` on the root of a marketing page. Leave app pages alone.
- Add a new style to both `surface.app` and `surface.marketing`, then run `npm run tokens`.

### Don't

- Don't edit `app/typography.css` or `tokens/figma/typography.*`. They are overwritten, and CI fails on hand edits.
- Don't use arbitrary values: `text-[13px]`, `leading-[18px]`, `tracking-[0.2em]`, `font-[550]`. ESLint flags them.
- Don't use a line height that isn't a multiple of 4px (no 1.65), or a size off the scale (no 13, 15 or 18px).
- Don't add another exception without a reason in the JSON. 14px is there because dense UI needs it, not as a precedent.
- Don't use bold (700) or heavier. Semibold (600) is the maximum.
- Don't use Tailwind's default type classes (`text-sm`, `text-2xl`, `font-bold`, `leading-relaxed`). They don't exist here, and ESLint flags them.
- Don't name a font in a component (`font-family: Geist`). Use `font-sans`, `font-display` or `font-mono`, so the surface can switch it.
- Don't mix surfaces on one screen. One surface per page.
- Don't use Cryonix type tokens or `--cx-*` names.

### Figma

Import `tokens/figma/typography.app.tokens.json` and `tokens/figma/typography.marketing.tokens.json` as two modes of one collection. Re-import after every token change.

### Migration status

- Existing Tailwind type classes were moved to the nearest step in one pass: `text-sm` to `text-14`, `text-base` to `text-16`, `text-xs` to `text-12`, `text-2xl` to `text-24`, `font-bold` to `font-semibold`; named line heights were removed so text uses its size's grid line height.
- 97 arbitrary type values (`text-[15px]`, `text-[13px]`, `text-[11px]` ...) are ESLint warnings until components move to `type-*` styles. Then the rule switches to `error`.
- Which routes count as marketing is decided when those pages are built.

## Spacing

Padding, margin, gap and offsets on WorldStreet's 8px grid, with 4px half-steps for small values. Tailwind's `--spacing` stays `0.25rem`, so step `n` is `n × 4px` and `leading-6` (24px) still works for typography.

```tsx
<section className="px-gutter py-section">
  <div className="flex flex-col gap-stack-lg">
    <article className="rounded-xl p-card">
      <h3 className="type-heading-3">Balance</h3>
      <p className="mt-stack-xs type-caption">Updated just now</p>
    </article>
  </div>
</section>
```

### How it works

```
tokens/spacing.tokens.json   source of truth (W3C DTCG 2025.10)
        │
        └─ npm run tokens ──▶ app/spacing.css                             imported by app/globals.css
                          ──▶ tokens/figma/spacing.app.tokens.json        Figma, app surface
                          ──▶ tokens/figma/spacing.marketing.tokens.json  Figma, marketing surface
                          ──▶ 100 spacing checks
```

### The scale rule

A spacing value is valid only if it is 0, or:

| Range | Multiple of | Values (px) | Tailwind steps |
| --- | --- | --- | --- |
| up to 24px | 4px | 4, 8, 12, 16, 20, 24 | 1, 2, 3, 4, 5, 6 |
| 25 to 64px | 8px | 32, 40, 48, 56, 64 | 8, 10, 12, 14, 16 |
| 65 to 128px | 16px | 80, 96, 112, 128 | 20, 24, 28, 32 |
| 129 to 256px | 32px | 160, 192, 224, 256 | 40, 48, 56, 64 |

That is 20 values including 0. Half-steps (4, 12, 20px) exist only at 24px and below, where control internals need them.

**`px` (1px) is the one exception**, for offsets that compensate a 1px border (`-mt-px`, `inset-px`).

Fractional steps (`p-1.5`, `gap-2.5`), other numbers (`p-7`, `mt-18`) and arbitrary lengths (`p-[13px]`) are off the grid, and ESLint flags them. Relative arbitrary values that scale with their container (`pt-[5cqw]`, `top-[68%]`) are allowed.

### Roles

Use a role for these jobs, not a raw step. Roles are Tailwind utilities, so they work with every spacing prefix: `p-card`, `px-control-x`, `gap-stack-md`, `py-section`, `px-gutter`.

| Role | Use for | App (px) | Marketing (px) |
| --- | --- | --- | --- |
| `control-x-sm` | Horizontal padding, small button, tab or input | 16 | 16 |
| `control-x` | Horizontal padding, default button or input | 20 | 20 |
| `control-x-lg` | Horizontal padding, large button or input | 24 | 24 |
| `icon-gap` | Icon to label inside a control | 8 | 8 |
| `stack-xs` | Label to helper text | 4 | 4 |
| `stack-sm` | List items, field to field, inside an item | 12 | 12 |
| `stack-grid` | Between repeated items in a collection: product grids, card carousels, tiles | 16 | 16 |
| `stack-md` | Groups inside a card; a collection's heading to its items | 24 | 24 |
| `stack-lg` | Between distinct cards or blocks that are not a collection; heading to content block | 32 | 40 |
| `stack-xl` | Block to block in a section | 48 | 64 |
| `card-sm` | Compact card or popover padding | 20 | 20 |
| `card` | Card, panel, dialog padding | 32 | 40 |
| `section` | Between page sections; from 1024px | 64; 96 | 64; 128 |
| `gutter` | Page side padding; from 768, 1024, 1536px | 20; 32, 40, 48 | 20; 32, 48, 64 |

The scale is airy: a pill's horizontal padding is at least half its height (`control-x-sm` 16 for 32px, `control-x` 20 for 40px, `control-x-lg` 24 for 48px), so its curve and its text get equal room; `npm run tokens` checks this. Controls and component internals are the same on both surfaces, so a button keeps its size and target area. Only the space between blocks grows on marketing, in step with its larger display type.

### Proximity ladder

Related things sit closer together than unrelated things (the Gestalt law of proximity). Space does the grouping, not boxes, so every level of grouping needs a clearly bigger gap than the level inside it:

$$g_{\text{outer}} \ge 1.5 \times g_{\text{inner}}$$

| Level | Role | px | × the level inside |
| --- | --- | --- | --- |
| Label to helper text | `stack-xs` | 4 | |
| Inside an item (image, title, price) | `stack-sm` | 12 | 3.00 |
| Item to item in a collection | `stack-grid` | 16 | 1.33 (exception) |
| A collection's heading to its items | `stack-md` | 24 | 1.50 |
| Section to section | `section` | 64 (96 from 1024px) | 2.67 |

- `stack-grid` is the one exception: 16px is the nearest grid step above 12px, and 18px would be off the 4px grid.
- With cardless (outline-only) cards, the eye measures content to content: card padding + gap + card padding. At 24px a product grid read 20 + 24 + 20 = 64px between cards, the same as between sections. At 16px it is 56px.
- **Plain cards** (no border or fill, like the product card's default `appearance="plain"`) group by space alone. In a grid of them, a card's text sits right above the next row's image, so the row gap must be at least 2× the largest gap inside the card: `gap-x-stack-grid gap-y-stack-lg` (16 between columns, 32 between rows, 2.67× the 12px inside).
- The [Stack](/components/stack) component (`components/ui/stack.tsx`) applies these roles: `<Stack gap="grid">`. Nest stacks from the inside out with growing gaps.
- The ladder lives in `tokens/spacing.tokens.json` (`$extensions["ws.space"].proximity`); `npm run tokens` checks it on both surfaces.

Containers: `max-w-shell` (1760px, app shell), `max-w-page` (1280px, marketing content), `max-w-reading` (736px, long-form text).

In CSS, use the variables: `padding: var(--ws-space-card);`, or `calc(var(--spacing) * 4)` for a step.

### Targets

Every pointer target is at least 24 × 24px (WCAG 2.2 SC 2.5.8). Primary controls are at least 44px tall on touch screens (`pointer: coarse`). If an icon is smaller than 24px, give the button padding so the hit area reaches 24px: a 16px icon with `p-1`.

### Checks

`npm run tokens` fails if any of these break:

- The primitives are exactly the values the scale rule allows, each in `rem` and equal to its step × 4px.
- The base is `0.25rem`, so `leading-<n>` keeps working.
- Each exception has a reason.
- Every role exists on both surfaces, and every value, at every breakpoint, points at a primitive.
- The role list in `lib/utils.ts` matches the JSON, so `cn("p-4", "p-card")` keeps only `p-card`. The type check does the same for text sizes, so `cn("text-14", "text-fg")` keeps both.
- Every breakpoint a role uses is defined, and every container is a multiple of 8px.
- On both surfaces, each step of the proximity ladder is at least 1.5× the step before it, except where the JSON records a reason (`stack-grid`, which must still be larger).

### Do

- Use a role for control padding, cards, stacks, sections and page gutters.
- Space repeated items (product grids, carousels, tiles) with `stack-grid`, and keep their heading `stack-md` away.
- Use a step for anything else: `gap-2`, `mt-4`.
- Round an off-grid value to the nearest step. On a tie, pick the multiple of 8; if both are, round up. Never round a gap to 0.
- Set `data-surface="marketing"` on the root of a marketing page; spacing follows the same switch as typography.

### Don't

- Don't edit `app/spacing.css` or `tokens/figma/spacing.*`. They are overwritten, and CI fails on hand edits.
- Don't use fractional steps (`p-1.5`, `gap-2.5`) or arbitrary lengths (`p-[13px]`). ESLint flags them.
- Don't change `--spacing`. Typography line heights depend on it.
- Don't size a control with padding. Set its height (Sizing), then pad the sides.
- Don't use Cryonix spacing tokens or `--cx-*` names.
- Don't give items in a group the same gap as the group's distance from its heading or its neighbors; the grouping disappears.

### Figma

Import `tokens/figma/spacing.app.tokens.json` and `tokens/figma/spacing.marketing.tokens.json` as two modes of one collection. Re-import after every token change.

### Migration status

- 213 off-grid classes in 64 files were moved to the nearest step in one pass: `gap-1.5` to `gap-2`, `py-2.5` to `py-2`, `px-3.5` to `px-4`, `mt-7` to `mt-8`, `gap-[15px]` to `gap-4`. No interactive target dropped below 24px.
- Role utilities are used in `family-drawer`, `toast` and `github-activity`. The other `components/ui` entries are showcase components without a control or card role.
- Control heights, sidebar and header widths are part of [Sizing](#sizing).

## Sizing

Fixed sizes for controls, icons, avatars, targets and the app shell, on the same 8px grid as spacing and type. Sizes are the same on both surfaces; a component picks a size (`md`, `lg`) instead of changing with the page. The one mode is touch: on `pointer: coarse`, small controls grow to 44px.

```tsx
<button className="inline-flex h-control-md items-center gap-icon-gap rounded-pill px-control-x type-label">
  <PlusIcon className="size-icon-sm" aria-hidden />
  Add money
</button>
```

### How it works

```
tokens/sizing.tokens.json   source of truth (W3C DTCG 2025.10)
        │
        └─ npm run tokens ──▶ app/sizing.css                             imported by app/globals.css
                          ──▶ tokens/figma/sizing.app.tokens.json        Figma, app surface
                          ──▶ tokens/figma/sizing.marketing.tokens.json  Figma, marketing surface
                          ──▶ 78 sizing checks
```

### The scale rule

| Range | Multiple of | Tailwind steps |
| --- | --- | --- |
| up to 64px | 4px | 1 to 16 |
| 65 to 256px | 8px | even steps from 18 to 64 |
| above 256px | 32px | multiples of 8 from 72 |

**Two stroke exceptions:** `px` (1px) and `0.5` (2px), for dividers, indicators and progress tracks only. Tailwind's named widths (`max-w-sm` to `max-w-7xl`) are multiples of 32px and stay valid. Relative values (`w-1/2`, `h-[70svh]`, `w-[8cqw]`) are allowed; arbitrary lengths (`h-[54px]`) and off-rule steps (`size-3.5`, `w-90`) are flagged by ESLint.

### Named sizes

| Class | px | Touch (`pointer: coarse`) | Use for |
| --- | --- | --- | --- |
| `h-control-xs`, `size-control-xs` | 24 | 44 | Row actions in dense tables |
| `h-control-sm`, `size-control-sm` | 32 | 44 | Toolbars, filters, chips |
| `h-control-md`, `size-control-md` | 40 | 44 | Default button, input, select |
| `h-control-lg`, `size-control-lg` | 48 | 48 | Primary form actions, marketing CTA |
| `h-control-xl`, `size-control-xl` | 56 | 56 | Hero CTA, amount entry |
| `size-icon-sm` | 20 | | With `type-label`, `type-body-sm`. The smallest icon |
| `size-icon-md` | 24 | | With `type-body`, `type-heading-4` |
| `size-icon-lg` | 32 | | With `type-heading-3` and larger headings |
| `size-icon-xl` | 48 | | Empty states, feature icons |
| `size-icon-2xl` | 64 | | Marketing hero feature icons only |
| `size-glyph-xs` | 12 | | Marks inside small controls: checkbox and radio marks, badge icons, `xs` buttons |
| `size-glyph-sm` | 16 | | Marks inside controls: carets, chip and close ×, pagination and breadcrumb marks |
| `size-avatar-xs` … `size-avatar-2xl` | 24, 32, 40, 48, 64, 96 | | The first four match control heights |
| `size-indicator-xs`, `size-indicator-sm` | 4, 8 | | Bullets, status dots, unread marks. Never a target on their own |
| `min-h-target`, `min-w-target` | 24 | 44 | Any custom interactive element |
| `h-header` | 56; marketing 72 (56 below 768px) | | App and site header |
| `w-sidebar` | 224 | | App sidebar |
| `w-rail` | 320 | | Right rail |
| `max-w-sheet` | 384 | | Sheets and side panels |

Buttons, inputs and selects share `control-*`, so a button and a field of the same size always line up. An icon is its text's line height: `type-label` has a 20px line, so its icon is 20px. No icon is under 20px; the 12px and 16px glyph sizes are only for marks inside a control (see [Icons](#icons)).

Containers (`max-w-shell`, `max-w-page`, `max-w-reading`) are in [Spacing](#spacing).

### Checks

`npm run tokens` fails if any of these break:

- Every size is in `rem` and follows the scale rule, including its touch value. Each exception has a reason.
- Every control is at least 24px, and at least 44px on touch.
- Each paired icon equals its type style's app line height; the smallest icon is 20px.
- Controls, icons, glyphs, avatars and indicators ascend; glyphs are smaller than the smallest icon and indicators smaller than the smallest glyph; avatars `xs` to `lg` equal control heights.
- The app header is `control-md` + 2 × 8px; the marketing header is `control-lg` + 2 × 12px.
- The size names in `lib/utils.ts` match the JSON, so `cn("size-4", "size-icon-sm")` keeps only `size-icon-sm`.

### Do

- Give buttons, inputs and selects `h-control-*`; square icon buttons `size-control-*`.
- Size icons with `size-icon-*`, picked by the text next to them; marks inside a control with `size-glyph-*`.
- Give any custom clickable element `min-h-target min-w-target`, or padding that reaches 24px.

### Don't

- Don't edit `app/sizing.css` or `tokens/figma/sizing.*`. They are overwritten, and CI fails on hand edits.
- Don't size anything with a spacing token or role (`w-card`, `size-stack-md`).
- Don't give an input a different height from a button of the same size.
- Don't put an object icon under 20px, use 14px or 18px icons, or arbitrary lengths (`w-[370px]`).
- Don't make a target smaller than 24px. The only exception is an inline link inside a sentence (WCAG 2.5.8), like the citation chips in `web-search`.

### Figma

Import `tokens/figma/sizing.app.tokens.json` and `tokens/figma/sizing.marketing.tokens.json` as two modes of one collection. Re-import after every token change.

### Migration status

- 139 size classes were changed in one pass: icons to `size-icon-*` (46), fixed-height buttons, inputs and links to `h-control-*` / `size-control-*` (30), and other off-rule sizes rounded (63), for example `size-3.5` to `size-4`, `h-2.5` to `h-2`, `w-[560px]` to `w-144`.
- The `toast` close button grew from 20px to 24px (`size-control-xs`), the one control that was under the WCAG minimum.
- 13 more controls and avatars whose classes sat in constants or `cn()` strings moved to named sizes during verification; 28px and 36px icon buttons grew to 32px and 40px.
- `components/ui`: 10 / 10 icon elements and 14 / 14 sized controls use named sizes.
- Indicator sizes were added after verification. 5 dots moved to `size-indicator-*`, and the last 9 unnamed 28px and 36px sizes were rounded to 32px and 40px.

## Radius

Corner radii on the same 4px grid as spacing and sizing. Components name a role (`rounded-card`), and the role points at a step. Radii are the same on both surfaces.

```tsx
<div className="rounded-card bg-surface-default p-card">
  <img className="rounded-xs" src="/chart.png" alt="" />
  <button className="h-control-md rounded-pill px-control-x type-label">Send</button>
</div>
```

### How it works

```
tokens/radius.tokens.json   source of truth (W3C DTCG 2025.10)
        │
        └─ npm run tokens ──▶ app/radius.css                 imported by app/globals.css
                          ──▶ tokens/figma/radius.tokens.json  Figma
                          ──▶ 23 radius checks
```

### The scale

| Class | px | Role classes that use it |
| --- | --- | --- |
| `rounded-none` | 0 | |
| `rounded-xs` | 4 | |
| `rounded-sm` | 8 | |
| `rounded-md` | 12 | `rounded-control` |
| `rounded-lg` | 16 | `rounded-panel` |
| `rounded-xl` | 20 | `rounded-card` |
| `rounded-2xl` | 24 | `rounded-dialog` |
| `rounded-3xl` | 32 | |
| `rounded-full` | fully round | `rounded-pill` |

Rule: multiples of 4px up to 24px, then 32px, then fully round. Tailwind's default radius names are reset, so these values replace Tailwind's (`rounded-lg` is 16px here, not 8px). shadcn components read `--radius`, which points at `control`.

### Roles

| Class | px | Use for |
| --- | --- | --- |
| `rounded-control` | 12 | Inputs, selects, textareas, icon buttons (`size-control-sm` and up). Line tabs have no radius |
| `rounded-panel` | 16 | Menus, popovers, dropdowns, toasts |
| `rounded-card` | 20 | Cards, tiles, list groups |
| `rounded-dialog` | 24 | Dialogs, sheets, drawers |
| `rounded-pill` | fully round | Buttons (all except icon buttons), default tabs and their list, segmented controls, chips, badges, avatars, toggles |

### Nested corners

When a child sits in its parent's corner, inset `d` px from both edges (a full-bleed image, a highlighted row, a chip inside a field), its radius is `max(R − d, 4)`, rounded down to the scale. The same radius on both looks wrong unless they touch. Content placed inside a body, like a button below a heading or a card in a dialog, isn't concentric and keeps its own role.

| Outer | Inset | Inner |
| --- | --- | --- |
| `rounded-card` (20) | 20 (`p-card-sm`) | `rounded-xs` (4) |
| `rounded-card` (20) | 8 | `rounded-md` (12) |
| `rounded-dialog` (24) | 32 (`p-card`) | `rounded-xs` (4) |
| `rounded-panel` (16) | 4 | `rounded-md` (12) |
| `rounded-control` (12) | 4 | `rounded-sm` (8) |

These pairs are part of the checks, so a change to a role that breaks one fails the build.

### Checks

`npm run tokens` fails if any of these break:

- The primitives are exactly the values the rule allows; `full` is the only fully round value.
- Every role points at a primitive, no two roles share a value, and no role reuses a primitive's name.
- Every nested pair above still holds.
- `--radius` (for shadcn) points at `control`.
- The role list in `lib/utils.ts` matches the JSON, so `cn("rounded-lg", "rounded-card")` keeps only `rounded-card`.

### Do

- Use a role for controls, panels, cards, dialogs and pills. Buttons are `rounded-pill`; icon buttons and fields are `rounded-control`. The `Button` component does this for you.
- Use `rounded-full` or `rounded-pill` for anything fully round.
- Shape a chat-bubble tail with a corner class from the scale: `rounded-2xl rounded-bl-xs`.

### Don't

- Don't edit `app/radius.css` or `tokens/figma/radius.tokens.json`. They are overwritten, and CI fails on hand edits.
- Don't write `50%`, `999px` or `9999px` for a pill, in classes or in `style={{ borderRadius }}`. ESLint flags them.
- Don't use arbitrary radii (`rounded-[14px]`). Container-relative values (`rounded-[2.4cqw]`) are fine.
- Don't copy a Tailwind radius from elsewhere by name: `rounded-lg` and `rounded-xl` mean different values here.
- Don't mix `rounded-pill` with a smaller corner on the same element (`rounded-pill rounded-r-sm`). The pill radius is infinite, so the browser scales every corner down and the smaller corners turn square. For a half-pill, set the round side to half the height (`rounded-l-xl` on a 40px control) and the other side to its own step.

### Figma

Import `tokens/figma/radius.tokens.json` as one collection with no modes. Re-import after every token change.

### Migration status

- 214 radius values in 71 files were rewritten from their old pixel value, not their name: `rounded-lg` (6px) and `rounded-xl` (10px) to `rounded-sm` (8px), `rounded-2xl` (16px) to `rounded-lg`, `rounded-md` and `rounded` (4px) to `rounded-xs`, `rounded-[14px]` to `rounded-lg`, large frames at 36 and 45px to `rounded-3xl`, and 3 inline `borderRadius: 999` to `var(--radius-pill)`.
- 16 controls moved to `rounded-control` and 12 cards to `rounded-card`.
- The migration also caught a `rounded` variable in `grid-reveal` and five comments or descriptions that use the word "rounded"; all were restored.

## Border width and focus

Two widths, 1px and 2px, and one focus ring drawn for you.

```tsx
<div className="rounded-card border border-line-subtle p-card">
  <button className="h-control-md rounded-pill px-control-x type-label">Send</button>
</div>
```

The button above needs no focus classes: base CSS gives every `:focus-visible` element the ring.

### How it works

```
tokens/border.tokens.json   source of truth (W3C DTCG 2025.10)
        │
        └─ npm run tokens ──▶ app/border.css                 imported by app/globals.css
                          ──▶ tokens/figma/border.tokens.json  Figma
                          ──▶ 8 border checks, plus focus contrast in the color checks
```

### Widths

| Token | px | Tailwind | Use for |
| --- | --- | --- | --- |
| `none` | 0 | `border-0`, `ring-0` | Removing a border |
| `hairline` | 1 | `border`, `border-b`, `ring`, `inset-ring`, `outline` | Dividers, card and input outlines, table rules |
| `strong` | 2 | `border-2`, `ring-2`, `outline-2` | Selected state, active tab indicator |

Nothing else: no `border-4`, no `border-[1.5px]`. ESLint flags other widths. Widths are the same on both surfaces and both themes.

### Border colors

Borders look light because of their color, not their width. Pick the lightest color the job allows:

| Class | Dark / light | Contrast | Use for |
| --- | --- | --- | --- |
| `border-line-subtle` (also any `border` with no color class) | zinc-800 / zinc-100 | about 1.3:1 | Cards, dividers, table rules, panels: decoration |
| `border-line` | zinc-700 / zinc-200 | 1.66 to 1.90:1 | Outline buttons, chips: controls a label already identifies |
| `border-line-control` | zinc-500 | 3.6 to 4.8:1 | Unchecked checkboxes and radios: the shape is the control (WCAG 1.4.11, 3:1, checked by `npm run tokens`) |

ESLint warns when a pill with side padding (a button or chip) uses `border-line-control`. Fields are filled and borderless.

### Surfaces

Layout is content first and borderless. Content sits on the canvas; a surface is a borderless fill used only when an object needs its own boundary.

| Element | Fill | Edge |
| --- | --- | --- |
| Content, lists, sections, headers | None | None: space separates |
| Object that needs a boundary (`Card`, sheet footer, order tracker) | `bg-surface-default` | None |
| Field | `bg-surface-hover`; invalid: `bg-error-bg-subtle` | None; invalid only: 2px bottom line in `error-default` |
| Tonal button, chip | `bg-surface-hover` | None |
| Floating layer | `bg-popover` / `bg-surface-elevated` and a shadow | None |

`surface-default` is a mix (`$extensions["ws.mix"]`) so it is visible against the page: about 1.15:1. `npm run tokens` checks it is at least 1.1:1, `surface-hover` at least 1.2:1, and placeholder text on `surface-hover`.

Forced-colors and increased-contrast modes get 1px outlines back, because tones disappear there (`app/globals.css`; add `data-surface-box` to a custom surface).

### Hover

Hover is gray, and it steps up from the surface it sits on:

| Where | Hover fill | Contrast with the surface (dark / light) |
| --- | --- | --- |
| Page and cards (`bg-canvas`) | `hover:bg-surface-hover` | 1.31 / 1.28 |
| Menus, selects, sheets, popovers (`bg-surface-elevated`) | `hover:bg-surface-strong`, `data-[highlighted]:bg-surface-strong` | 1.45 / 1.66 |

- Inside a floating layer, don't use `surface-hover`: in dark it is the same zinc-800 as the layer (1.00:1), so the hover disappears.
- The brand tint (`bg-brand-bg-subtle`) is for state only: selected, current, checked. On dark it is 1.23:1 against the canvas and on light 1.04:1, too faint for hover, and gold over black reads poorly.
- Hover text goes from muted to `text-fg`, never to `text-brand-text`. Gold text marks the current page or a checked option.
- `npm run tokens` checks both pairs in every theme (at least 1.2:1) and fails if any `hover:`, `focus:`, `data-[highlighted]:` or `data-[state=open]:` class uses `brand-bg-subtle` or `brand-text`.

Don't nest a bordered card inside another bordered card. Inside a card, group with spacing and dividers (`border-t`, `divide-y`), which are subtle by default. ESLint warns on `rounded-card` combined with a `bg-surface-*` or `bg-card` fill.

### Focus

Every element that receives keyboard focus gets the same ring, from base CSS:

| Part | Value |
| --- | --- |
| Width | `--ws-focus-width`, 2px |
| Offset | `--ws-focus-offset`, 2px outside the element |
| Color | `--ws-focus-ring` (Color token): gold-200 on dark, gold-700 on light |

The color is at least 3:1 against the canvas, default and elevated surfaces in both themes, checked by `npm run tokens`. A 2px solid outline also meets WCAG 2.4.13 (Focus Appearance).

| Class | Use when |
| --- | --- |
| (nothing) | Almost always. The base rule draws the ring |
| `focus-ring-inset` | The element sits in a parent with `overflow: hidden`, which would clip an outside ring (WCAG 2.4.11) |
| `focus-ring` | A custom widget that the base rule doesn't reach |

### Checks

`npm run tokens` fails if any of these break:

- Widths are exactly 0, 1 and 2px, in px.
- The focus width points at a width and is at least 2px; the offset is not negative.
- The focus color exists in every color theme, and is at least 3:1 on the canvas, default and elevated surfaces (color checks).

### Do

- Leave focus alone. Remove any focus ring you are about to add.
- Use `focus-ring-inset` for items inside clipped lists, menus and scroll areas.
- Show selection with `border-2` or `ring-2` in a color token, not with a thicker border.

### Don't

- Don't use `outline-none` or `outline-hidden`. They hide the focus ring, and ESLint flags them.
- Don't add `focus-visible:ring-*`, `focus:outline-*` or a focus `box-shadow`. ESLint flags them.
- Don't use translucent focus indicators (halos, `ring-*/30`). They fail 3:1.
- Don't edit `app/border.css` or `tokens/figma/border.tokens.json`. They are overwritten, and CI fails on hand edits.

### Figma

Import `tokens/figma/border.tokens.json` as one collection with no modes. Re-import after every token change.

### Migration status

- 100 hand-rolled focus classes in 34 files were removed (`focus-visible:ring-2` ×25, `focus-visible:outline-2` ×14, `outline-focus` ×7, `outline-[#868593]` ×7, `shadow-focus-ring-button` ×5, and rings in foreground, brand, black, white and component accent colors), plus 40 `outline-none` / `outline-hidden`.
- 2 components that drew their ring inside (`ring-inset`) now use `focus-ring-inset`.
- The base style's `outline-ring/50` (a 50% translucent outline color on every element) was removed from `app/globals.css`.
- 2 `border-[1.5px]` became `border` (1px).

## Shadow

Three shadows, for things that float. The layer's surface and 1px edge separate it; the shadow adds depth.

```tsx
<div className="rounded-panel border border-line-subtle bg-popover p-1 shadow-overlay">…</div>
```

### Roles

| Class | x / y / blur / spread (px) | Dark (black) | Light (zinc-950) | Use for |
| --- | --- | --- | --- | --- |
| `shadow-raised` | 0 / 4 / 8 / -4 | 40% | 16% | Switch and slider thumbs, selected segment and default tab |
| `shadow-overlay` | 0 / 8 / 24 / -8 | 60% | 12% | Menus, select, popovers, navigation menu, toasts, floating bars |
| `shadow-modal` | 0 / 24 / 64 / -16 | 80% | 16% | Dialogs, sheets, drawers, command menu |

`shadow-none` removes one. Tailwind's size names (`shadow-sm` to `shadow-2xl`) no longer exist.

Squircle shapes clip a box-shadow, so use `drop-shadow-overlay` or `drop-shadow-modal` on their wrapper. They are generated from the same tokens, with half the blur and no spread.

### Rules

- Shadow only what floats. Cards, fields, chips, buttons, rows and media tiles have none.
- A floating layer also has `bg-popover` or `bg-surface-elevated`; the tone and shadow separate it, with no border. Forced and increased contrast add an outline.
- Tooltips have no shadow: the inverted fill separates them.
- Never draw a border with a shadow; use `border`, `ring` or `inset-ring`.
- No glows, no colored shadows, no lift on hover.
- Exceptions: the autofill inset fill in `password-input`, and artwork (`folder-component`, orbs).

### Checks

`npm run tokens` fails if any of these break: both themes define exactly the three roles; every offset, blur and spread is on the 4px grid; shadows cast down and never spread out; dark uses black and light uses zinc-950; offset and blur ascend; `lib/utils.ts` lists the roles. ESLint warns on size names, arbitrary shadows, shadow colors and a shadow on `rounded-card`.

### Figma

Import `tokens/figma/shadow.dark.tokens.json` and `tokens/figma/shadow.light.tokens.json` as two modes of one collection. Re-import after every token change.

### Migration status

- The eight `--shadow-*` values in `app/globals.css` and the `border-apple` utility were removed.
- Floating layers moved to the roles; family drawer, mobile sidebar and emoji reaction menu gained a shadow and an edge.
- In-flow shadows were removed from task list, prompt box, password input, FAQ, web search, delete button and demo specimens, with an outline where the shadow was the only edge.
- Not checked in a browser; the alpha values are a first pass.

## Opacity

Opacity marks a state. Text hierarchy comes from color tokens.

| Class | Value | Use for |
| --- | --- | --- |
| `opacity-disabled` | 50% | Disabled controls and their labels |
| `opacity-dim` | 60% | Busy or unavailable media and icons, never text |
| `bg-scrim` | black 60% (dark), zinc-950 40% (light) | Behind dialogs, sheets, drawers, command menu |

Besides these, only `opacity-0` and `opacity-100`.

### Rules

- Disable once, on the control; nested opacity multiplies.
- Show a state another way too: the `disabled` attribute, or words.
- Never fade text with `opacity-*` or `text-…/40`; use `text-fg`, `text-fg-secondary` or `text-fg-muted`.
- Hover is a gray fill or text stepping to `text-fg`, not a fade.
- Artwork and animation keep their own values; write them as `opacity-[n]`.

### Checks

`npm run tokens` fails if: the file doesn't define exactly the two roles, a value is outside 0 to 1, `dim` isn't above `disabled`, a theme has no translucent scrim, or `lib/utils.ts` doesn't list the roles. ESLint warns on other numeric opacity, color alpha on text and a hand-made black overlay.

### Figma

Import `tokens/figma/opacity.tokens.json`. The scrim is in the color files.

### Migration status

- Disabled styles moved to `opacity-disabled`; four overlays to `bg-scrim`.
- Faded text moved by strength: 85% and up to `text-fg`, 65 to 80% to `text-fg-secondary`, 60% and lower to `text-fg-muted`; faded hover states to `text-fg`.
- Color alpha on fills, borders and gradients is not migrated.
- Not checked in a browser.

## Motion

Duration and easing, one system. Motion explains a change and gets out of the way.

| Duration | ms | Use for |
| --- | --- | --- |
| `duration-fast` | 150 | Hover, press, color change, exits. The default |
| `duration-standard` | 200 | Menus, popovers, accordion, toggles |
| `duration-slow` | 300 | Sheets, drawers, dialogs |
| `duration-considered` | 500 | Large reveals and progress |
| `duration-spin` | 1000 | One turn of a spinner (`animate-spin`) |
| `duration-pulse` | 2000 | Skeletons and live indicators (`animate-pulse`) |

| Easing | Curve | Use for |
| --- | --- | --- |
| `ease-standard` | `0.22, 1, 0.36, 1` | Entering and most changes. The default |
| `ease-exit` | `0.7, 0, 0.84, 0` | Leaving |
| `ease-in-out` | `0.65, 0, 0.35, 1` | Moving while staying on screen |
| `ease-linear` | | Loops only |

Springs, for `motion/react`, in `lib/motion-tokens.ts`: `snappy` (0.25s, bounce 0.1), `smooth` (0.4s, 0), `bouncy` (0.4s, 0.3).

### Rules

- A transition with no duration or easing class already uses `fast` and `standard`.
- Leave faster than you arrive: `ease-exit` at `fast`.
- Animate transform, opacity and color, not width, height or position.
- Delays are multiples of 50ms.
- Reduced motion: a generated global rule shortens all CSS motion; spinners keep turning at half speed. JavaScript motion needs `MotionConfig reducedMotion="user"` or `useReducedMotion`.
- Components shipped through the registry write the token values in place, so they don't depend on `lib/motion-tokens.ts` (`toast`, `otp-input`).

### Signature motion

Where the animation is the product, components keep their own tuned values: the orbs, folder component, gravity letters, gooey nav, emoji reaction, delete button, the animated sidebars and other showcase components, the gooey navbar's morph and pop, and the not-found digits.

### Checks

`npm run tokens` fails if a duration isn't a multiple of 50ms or the UI durations don't ascend, an easing isn't a valid cubic bezier or repeats another, a spring lacks a duration or bounce, or `lib/utils.ts` doesn't list the roles. ESLint warns on numeric or arbitrary `duration-*`, `ease-out`, `ease-in`, arbitrary easing and `transition-all`.

### Figma

Import `tokens/figma/motion.tokens.json`.

### Migration status

- `duration-150 / 200 / 300 / 500` classes moved to roles; `ease-out` to `ease-standard`; named animations are built from the tokens.
- Site chrome imports `lib/motion-tokens.ts`. Showcase JavaScript motion is unchanged.
- Three older layout transitions remain.
- Not checked in a browser.

## Z-index

Seven page layers. Inside a component, order with -1 to 3.

| Class | Value | Use for |
| --- | --- | --- |
| `z-header` | 10 | Sticky and fixed navigation, site chrome |
| `z-floating` | 20 | Floating bars and prompts that don't block the page |
| `z-overlay` | 30 | Scrim, sheet, drawer, dialog, command menu |
| `z-popover` | 40 | Menus, select, popovers (above overlays, so a select in a sheet shows) |
| `z-toast` | 50 | Toasts |
| `z-tooltip` | 60 | Tooltips |
| `z-skip` | 70 | The skip link |

### Rules

- Fixed, sticky and portaled elements use a layer class.
- Inside one layer, later in the document wins.
- Local order uses `-z-1` to `z-3`, under `isolate` if it could leak.
- Never raise a number to win a fight; move the element to the right layer or a portal.
- One exception: the mobile sidebar toggle is `z-popover` so it stays above its own drawer.

### Checks

`npm run tokens` fails if the roles or their order change, layers aren't 10 apart, `skip` isn't highest, or `lib/utils.ts` doesn't list them. ESLint warns on `z-4` and above and on `z-[…]`.

### Figma

Import `tokens/figma/z-index.tokens.json`.

### Migration status

- 53 uses moved to a layer or the local range; the toaster takes `z-toast` instead of its library default.
- The site gained a skip link on its navbar and sidebar pages.
- Not checked in a browser.

## Breakpoint

Screen widths arrange the page; components respond to their container.

| Prefix | From | Use for |
| --- | --- | --- |
| `sm:` | 640px | Large phone: two columns |
| `md:` | 768px | Tablet: sidebar appears, headings grow |
| `lg:` | 1024px | Laptop: full navigation, wider gutters |
| `xl:` | 1280px | Desktop |
| `2xl:` | 1536px | Wide desktop |

### Rules

- Mobile-first: base styles are the phone, prefixes add upward. No `max-*` prefixes.
- No `min-[…]` or `max-[…]`.
- A component that can sit in a column uses `@container` with Tailwind's container steps (`@3xs` 256px to `@3xl` 768px).
- JavaScript imports widths from `lib/breakpoints.ts`.
- Layouts must work from 320px.

### Checks

`npm run tokens` fails if a step isn't a `rem` multiple of 8px or they don't ascend, or if the breakpoints in the spacing, typography or sizing tokens differ. ESLint warns on arbitrary and `max-*` width prefixes.

### Figma

Import `tokens/figma/breakpoint.tokens.json`.

### Migration status

- The mobile hook builds its query from `md`; two `min-[400px]` classes in the ecommerce template became container queries.
- Reflow at 320px has not been checked.

### Press and feedback

`press` shrinks to `--ws-press-scale` (0.97) while held; include `scale` in the component's transition. `animate-pop` marks a selection, `animate-shake` an invalid field. All stop under reduced motion.

## Icons

WorldStreet uses one icon library, `@worldstreet/icons`, in two styles: Duotone and Filled. Sizes are the `size-icon-*` (20px and up) and `size-glyph-*` (12 and 16px) tokens in [Sizing](#sizing). The page at `/foundations/icons` previews the essential set, and https://worldstreet-design-system.vercel.app/icons/preview.html has every icon.

The package is not on npm. Its file lives in this repo at `public/icons`, and registry items install it from there. For a new icons release, replace that file and the version in `registry.json` and `package.json`:

```bash
npm i https://raw.githubusercontent.com/millercreator/worldstreet-ds/main/public/icons/worldstreet-icons-1.0.0.tgz
```

Never use a sparkle, twinkle or magic wand icon, drawn or imported. AI and assistant features are named in words, or use `MessageDotsIcon`. `npm run tokens:check` fails on a sparkle or magic import.

```tsx
import { WalletIcon, ChevronDownIcon, HeartIcon } from "@worldstreet/icons";

<WalletIcon className="size-icon-md" />
<Button>Accounts <ChevronDownIcon /></Button>
<HeartIcon data-filled={saved} className="size-icon-sm" />
<WalletIcon className="icon-gold size-icon-xl" />
```

Server and client components can both render an icon. To pass an icon component as a prop, pass it from a client component, or pass the element (`<WalletIcon />`).

### Styles

| Style | Use for |
| --- | --- |
| Duotone (default, not written) | Every icon at rest: a line over a soft shape at 35% |
| `data-filled` | Selected or on: active nav item, saved heart, rated star, stop. The soft shape goes solid |

`data-filled` takes a boolean, so `data-filled={saved}` works. An icon with no soft shape, such as a check or an arrow, looks the same in both styles. An icon with a mark inside its shape, such as `BadgeCheckIcon`, stays Duotone: filling it hides the mark.

### Color

The package paints a gold gradient by default. `worldstreet-base.css` sets `--ws-icon-from` and `--ws-icon-to` to `currentColor`, so here an icon takes the color of its text and follows text tokens. `icon-gold` brings the gradient back for a feature icon; never use it on a gold surface. Don't set `tone`.

### Sizes

An **icon** shows a thing and is 20px or larger. A **glyph** is a mark inside a control (chevron, ×, check, minus, dots) and may be 12 or 16px.

Icons draw on a 24-unit grid with a 2-unit line: 1px at 12, 1.33px at 16, 1.67px at 20, 2px at 24. The line is never set by hand. An icon draws at 24px unless sized, so size every icon, or let a Button, Chip, Badge or Breadcrumb do it.

Decorative icons are hidden from assistive technology already. Give a meaningful icon `label="Verified"`; an icon-only button needs `aria-label`.

### Naming

Every export is PascalCase with an `Icon` suffix, so nothing clashes with a component: `CardIcon`, `LinkIcon`, `SearchIcon`. Import it under that name, with no alias. Some names to know: `XIcon` (close), `MenuIcon` (drag handle), `MoreIcon` (more), `BadgeCheckIcon` (verified), `SettingsIcon`, `TrashIcon`, `CommentIcon` (reply), `RequestMoneyIcon` (receive).

### Checks

`npm run tokens:check` runs `scripts/tokens/icons.mjs`: no other icon library is imported; icons are imported under their own name; no icon sets `weight` or `strokeWidth`; a named icon uses `label`, not `aria-label`; no sparkle or magic icon. It does not check that every icon is sized.

### Migration status

- Reicon was replaced by `@worldstreet/icons`, and `reicon-react` removed. Registry items depend on the package by its file URL.
- 25 Reicon names had no icon of the same name and took the closest one, for example `Verify` to `BadgeCheckIcon`, `Reorder` to `MenuIcon`, `MoneyBag` to `CoinsIcon` and `BranchUp` to `MergeIcon`.
- Hand-drawn inline SVG icons in site chrome and animated icons in `delete-button` and `family-drawer` are not migrated.
