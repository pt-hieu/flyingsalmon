A shadcn registry that doubles as Brian's design system and public design portfolio.
Namespace: `@flyingsalmon`. First consumer: hottrip, an AI trip planner in the sibling repo `../hottrip`; this registry dictates its stack.

## Coding conventions

Every coding rule, for the registry and the docs site alike, is in `CODING_STANDARDS.md`.

`CODE_MAP.md` says where things live in this repo, one fact per line, and it is searched, not read through. Before searching the code, run one case-insensitive `rg` over the map for the words of the request (the thing's name as Brian says it, a label on screen, a symbol, a path), in a call of its own, because a code search sent alongside it cannot use the answer. Open the paths the matching lines name. For a change, `rg -o '^- \*\*[^*]+' CODE_MAP.md` lists the tasks the map knows, and a search for a task's name returns every file that change touches. When no line answers, search the code, then add the line that would have answered. A brief to a subagent that will work in the code carries this instruction. A change that adds, moves, or removes a directory, an entry point, or a path the map names updates the map in the same commit.

## Docs copy

Every word a docs-site visitor reads follows these rules:

- **British English** in prose: colour, centre, behaviour, organise. Code stays as written (`color`, `text-center`, prop names), including inside `<code>` in prose.
- **Voice**: declarative, opinionated, plain. Short definite sentences that name who owns what, as in "A link navigates and a button acts" or "You compose what goes inside; the card fixes only the edge, the padding, and the interaction feedback." Sentence case for headings. Second person when giving guidance; every rule carries its reason.
- **Guide first, spec second.** The page body tells a consumer when and how to use the component. Implementation detail (pixel arithmetic, Radix internals, easing strings, measured contrast ratios) goes in the page's collapsible Notes section.
- **Rules are design decisions.** Every rule says what a screen looks like or how it behaves. House style lives in `CODING_STANDARDS.md` and the linter. How to call a component goes in that prop's description in the API table, or in Usage when it spans several props.
- **Current state only, public audience.** Copy describes the component as it ships. Issue numbers, ADR numbers, specs, people's agreements, and build history stay in the repo.
- **Examples are trips.** Demo content is trips, places, and travellers, built from this registry's own components (a date goes in DatePicker). Each example shows one idea, and its caption names it.
- **No consumer named.** The site presents flyingsalmon as an opinionated design system on its own; hottrip stays in the repo. An email or link in a demo uses `example.com`.

## Where to look

- Adding, renaming, or removing a component, a component file, an enum member, or a theme token: `docs/agents/change-recipes.md` lists every file that moves with it.
- Editing a registry item's `css`, `cssVars`, or imports, or debugging a consumer's `shadcn add`, or fixing a `@shadcn/lint` error: `GOTCHAS.md`.
- Adding or editing a docs page: `docs/agents/docs-page-template.md`.

## Structure rules

- `src/registry/` is the single source of truth for every distributable file, including a script a component ships and its `guidelines.md`, which live in that component's folder. `registry.json` composes it. The theme is the exception: its tokens live in `src/styles.css` and in the `theme` item of `registry.json`.
- Docs pages import components from `@/registry/...` directly. Never copy a registry component into `src/components/` — that folder is for docs-site-only chrome (preview shells, navigation).
- One import alias: `@/` → `src/`. Do not introduce others.
- `components.json` aliases must stay consistent with actual import paths; `shadcn build` rewrites imports for consumers, not for this repo.

## Design system rules

- Mood: bold, warm, social.
- Type: Bricolage Grotesque (`--font-heading`) for headings/display, Onest (`--font-sans`) for body and UI. Both OFL 1.1; keep license files with any bundled font.
- Color: an orange primary (`orange-600`, hue ~41 in OKLCH, a fill under white text; marks take `--indicator` orange-600, orange text takes `--primary-text` orange-700) over an `orange-50` beige page, with white cards, popovers, and field boxes, orange borders, and neutral-gray text (chroma 0). All colors in OKLCH. Light mode only: no dark theme, no `dark:` variants.
- Palette-only colors: every color is a step from the Tailwind OKLCH palette (neutral grays, orange brand, red destructive) behind functional aliases. No color alpha anywhere in the repo, docs chrome included; element opacity for disabled states and motion is fine. See `docs/adr/0004-palette-only-colors.md`.
- Flat surfaces: no shadows, no elevation tokens. Surfaces separate by solid borders and background steps; interaction feedback lives in the border. See `docs/adr/0003-flat-surfaces.md`.
- Spacing: every padding, gap, margin, and size is a step on Tailwind's 4px scale (`gap-2`, `--spacing(6)`), never a pixel value. Card, dialog, and timeline expose their spacing as `--card-spacing`, `--dialog-spacing`, and `--timeline-spacing` instead of a density prop. The docs spacing page lists each step's job.
- Radius: 12px base via `--radius: 0.75rem`. Never hardcode radii; derive from the scale.
- Motion: small, springy, under 200ms (continuous indicators like spinner/skeleton exempt, and the sticker's boil and scroll-linked pop-in are documented exceptions). Values, spring presets, and engine split are fixed in `docs/adr/0001-motion-language.md` — specs quote its names. Layout animation allowed via motion's `layout` prop. Do not worry about `prefers-reduced-motion`: no component implements it, no spec asks for it, and no review flags its absence.
- Accessibility: visible focus states and full keyboard paths are hard requirements. Contrast is a soft one — WCAG AA is the default, and a component ships below it only where Brian has agreed to that specific case. Record the measured ratio and his agreement in the ADR that owns the color.

## Feedback rule

The acting component shows its own busyness: buttons morph through a loading state; form fields show their own errors. Success and error results belong to the app. **Feedback appears where the user's attention already is and stays until they have seen it** (ADR 0008). Homes for a result, in order: the affected item (it appears, updates, or shows a failed state with retry); the acting surface (the form's result slot, below the actions row, via alert); a shell-owned persistent notice, only when there is no visible home. Anything that auto-dismisses, stacks, has no owner, or has no link back to its subject is banned — that is what "toast" meant, and the bottom-right corner fails on every count. The registry enforces this on its own components and documents the ranking as guidance; the docs principles page states it.

## Publishing

The site and registry are public at `https://flyingsalmon.superbrian.dev`. No registry versioning: ship-and-overwrite.

---

Issues live in this repo's GitHub Issues (`gh` CLI). See `docs/agents/issue-tracker.md`.
Single-context: one `GLOSSARY.md` at the repo root plus `docs/adr/`. See `docs/agents/domain.md`.
