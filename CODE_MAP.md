# Code map

Where things live in this repo, one fact per line.

## Areas

- `src/registry/` is the single source of truth for every distributable file; `registry.json` composes it.
- `src/registry/ui/` holds one folder per registry component (42 components), such as `src/registry/ui/button/`.
- `src/registry/ui/accordion/` is the accordion (collapse, collapsible, disclosure, expansion panel): `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent`, single or multiple mode by `AccordionType`.
- `src/registry/ui/alert/` is the alert (callout, inline message) that fills a form's result slot: `Alert`, `AlertTitle`, `AlertDescription`; `alertStatusByVariant` in `src/registry/ui/alert/alert-status-by-variant.ts` decides each `AlertVariant`'s icon and whether it announces as an alert or a status.
- `src/registry/ui/avatar/` is the avatar (profile picture, initials): `Avatar`, `avatarVariants`, and its group color by `AvatarColor`.
- `src/registry/ui/avatar-group/` is the avatar group (avatar stack, facepile): `AvatarGroup`; `src/registry/ui/avatar-group/resolve-roster.ts` decides how many avatars show before the overflow count, and `src/registry/ui/avatar-group/roving-focus.ts` moves focus between them.
- `src/registry/ui/badge/` is the badge (chip, tag, pill, label), never focusable: `Badge`, `badgeVariants`, which the combobox chip also wears.
- `src/registry/ui/breadcrumb/` is the breadcrumb (trail): `Breadcrumb`, `BreadcrumbItem`, `BreadcrumbSeparator`, and `BreadcrumbEllipsis` for the collapsed middle levels, a menu built on dropdown-menu.
- `src/registry/ui/button/` is the button (action, CTA, icon button, loading button): `Button`, `buttonVariants`, `ButtonVariant`, `ButtonSize`; its loading state renders a spinner sized by `src/registry/ui/button/spinner-size-by-button-size.ts`.
- `src/registry/ui/calendar/` is the calendar (month view, date grid) with single and range mode: `Calendar`, `CalendarRange`, `CalendarMode`; `describeDay` in `src/registry/ui/calendar/utils.ts` decides how a day paints: unavailable day, selected, range band, today.
- `src/registry/ui/card/` is the card (paper, panel, tile): `Card`, `CardMedia`, `CardHeader`, `CardTitle`, `CardDescription`, `CardAction`, `CardContent`, `CardFooter`, spaced by `--card-spacing`.
- `src/registry/ui/checkbox/` is the checkbox (tick box), a field family member: `Checkbox`, `CheckboxCheckedState`; the tick and the indeterminate dash are drawn from `src/registry/ui/checkbox/mark-paths.ts`.
- `src/registry/ui/combobox/` is the combobox (autocomplete, typeahead, tags input) on downshift, single or multiple with chips: `Combobox`, `ComboboxItem`, `ComboboxGroup`, `ComboboxEmpty`; `createComboboxStateReducer` in `src/registry/ui/combobox/combobox-state-reducer.ts` overrides downshift's state changes, such as keeping the panel shut when it cannot open.
- `src/registry/ui/date-picker/` is the date picker (date input, date range picker) on React Aria segments: `DatePicker`, `DatePickerRange`; `src/registry/ui/date-picker/describe-rejection.ts` picks the message for a rejected entry, and `toEntry` in `src/registry/ui/date-picker/value-conversion.ts` converts the ISO string or range value into React Aria dates.
- `src/registry/ui/dialog/` is the dialog (modal, popup, confirm) with the pending state: `Dialog`, `DialogTrigger`, `DialogContent`, `DialogSurface`, `DialogTitle`, `DialogBody`, `DialogFooter`, `DialogClose`; drawer re-exports its parts.
- `src/registry/ui/drawer/` is the drawer (sheet, side panel, slide over) anchored to the right edge: `Drawer`, `DrawerContent`, and the dialog parts it re-exports under `Drawer` names, so a change to `src/registry/ui/dialog/` reaches it.
- `src/registry/ui/dropdown-menu/` is the dropdown menu (context menu, action menu, overflow menu): `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuItemVariant` for the destructive item.
- `src/registry/ui/empty-state/` is the empty state (blank slate, zero state, no results): `EmptyState`, `EmptyStateSticker`, `EmptyStateIcon`, `EmptyStateTitle`, `EmptyStateDescription`, `EmptyStateActions`.
- `src/registry/ui/error-state/` is the error state (failed state, retry), an empty state announced as an alert: `ErrorState`, built on `src/registry/ui/empty-state/`.
- `src/registry/ui/form/` is the form layout with its actions row and result slot: `Form`, `FormActions`.
- `src/registry/ui/icon-tooltip/` is the icon tooltip (info icon, icon hint): `IconTooltip`, a focusable icon that opens a tooltip.
- `src/registry/ui/input/` is the input (text field, text input), a field family member: `Input`, `InputType`, `InputSize`, with its end action and loading spinner.
- `src/registry/ui/notice/` is the notice (what a toast, banner, or snackbar request means here), shell-owned and one at a time: `NoticeProvider`, `useNotice`, `NoticeHandle`; `useNoticeAnnouncer` in `src/registry/ui/notice/use-notice-announcer.ts` owns the polite and assertive live regions.
- `src/registry/ui/number-field/` is the number field (number input, spin button): `NumberField`; `src/registry/ui/number-field/stepping.ts` decides stepping and clamping, `src/registry/ui/number-field/step-keys.ts` the keys that step, and `src/registry/ui/number-field/use-hold-repeat.ts` the press-and-hold repeat.
- `src/registry/ui/page-header/` is the page header (page title, heading) at the bar height: `PageHeader`, `PageHeaderTitle`, `PageHeaderActions`.
- `src/registry/ui/pagination/` is the pagination (pager, page numbers): `Pagination`; `src/registry/ui/pagination/page-window.ts` decides which page numbers and ellipses show, and `src/registry/ui/pagination/page-labels.ts` their accessible labels.
- `src/registry/ui/progress/` is the progress bar (loading bar, meter), determinate or indeterminate: `Progress`, `ProgressState`.
- `src/registry/ui/radio-group/` is the radio group (radio button, option group), a field family member: `RadioGroup`, `RadioGroupItem`, `RadioGroupOrientation`.
- `src/registry/ui/select/` is the select (dropdown, picker, listbox), a field family member on Radix: `Select`, `SelectItem`, `SelectGroup`, `SelectLabel`, `SelectSeparator`; its items wear the shared rules of `src/registry/lib/menu.ts`.
- `src/registry/ui/separator/` is the separator (divider, rule, hr): `Separator`, `SeparatorOrientation`.
- `src/registry/ui/sidebar/` is the app sidebar (side nav, navigation rail, nav drawer) that collapses to a strip: `Sidebar`, `SidebarProvider`, `SidebarTrigger`, `SidebarNav`, `SidebarItem`, `SidebarNest`, `useSidebar`; `src/registry/ui/sidebar/sidebar-strip-threshold.ts` and `src/registry/ui/sidebar/wide-viewport.ts` decide when it collapses.
- `src/registry/ui/skeleton/` is the skeleton (placeholder, shimmer) for a region still loading: `Skeleton`, `SkeletonVariant`.
- `src/registry/ui/slider/` is the slider (range input, stepped slider, scale) with a dot per step: `Slider`; `src/registry/ui/slider/track-position.ts` places the thumb and dots.
- `src/registry/ui/spinner/` is the spinner (loader, circular progress, activity indicator): `Spinner`, `SpinnerSize`, embedded by button and the field end slots.
- `src/registry/ui/stepper/` is the stepper (steps, wizard, step indicator), display only: `Stepper`, `StepperSegmentState`.
- `src/registry/ui/sticker/` is the hand-drawn sticker (illustration, doodle) with its die-cut edge and line boil: `Sticker`, `StickerArt`, `StickerRoleClassNames`; `src/registry/ui/sticker/sticker-sketch.ts` holds `drawSticker` and `writeSticker`, which the drawing scripts in `scripts/` call.
- `src/registry/ui/switch/` is the switch (toggle switch), with its own label and no error state: `Switch`, `SwitchSize`.
- `src/registry/ui/table/` is the table (data table, data grid): `Table`, `TableHeader`, `TableBody`, `TableRow`, `TableHeadCell`, `TableCell`, `TableFooter`; `src/registry/ui/table/use-horizontal-overflow.ts` detects a table wider than its box.
- `src/registry/ui/tabs/` is the tabs (tab bar, tab list): `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`, `TabsActivationMode` for automatic or manual activation.
- `src/registry/ui/text-link/` is the text link (link, anchor, hyperlink) inside a sentence: `TextLink`.
- `src/registry/ui/textarea/` is the textarea (text area, multiline), a field family member that can autosize: `Textarea`.
- `src/registry/ui/timeline/` is the timeline (activity feed, history) of markers and connectors: `Timeline`, `TimelineItem`, `TimelineMarker`, `TimelineTitle`, `TimelineDescription`, `TimelineContent`, spaced by `--timeline-spacing`.
- `src/registry/ui/toggle-group/` is the toggle group (segmented control, toggle buttons, button group) of chips, single or multiple with `max`: `ToggleGroup`, `ToggleGroupItem`, `ToggleGroupMode`.
- `src/registry/ui/tooltip/` is the tooltip (hint, hover text): `Tooltip`, `TooltipProvider`, which `src/routes/__root.tsx` mounts around the whole site.
- `src/registry/lib/` holds the modules shared between registry components; each ships as its own `registry:lib` item in `registry.json`, and a change reaches every component that imports it.
- `src/registry/lib/interaction.ts` holds the disabled state and the focus ring shapes of the interactive components: `disabledInteraction`, `offsetFocusRingGeometry`, `boundaryFocusRingGeometry`, `boundaryFocusWithinRingGeometry` (ADR 0003, ADR 0006).
- `src/registry/lib/field.tsx` holds what the field family shares: the id linkage `useFieldIds`, the label variants `fieldLabelVariants` with `FieldLabelPlacement`, `FieldDescription`, `FieldErrorMessage`, and the end slot for a button or spinner (`fieldEndSlotButton`).
- `src/registry/lib/menu.ts` holds the menu item rules that dropdown-menu and select share, including the highlighted state: `menuContent`, `menuItem`, `menuItemHighlighted`, `menuItemDestructive`.
- `src/registry/lib/motion.ts` holds the motion language values: `motionDurations`, the spring presets `springBounce` and `springSettle`, and `collapsePresence` (ADR 0001).
- `src/registry/lib/panel.ts` holds `PanelSide` and `PanelAlign`, the placement enums of the floating components.
- `src/registry/lib/actions-row.ts` holds `actionsRow`, the class string for the row of buttons at the foot of a form (`src/registry/ui/form/form-actions.tsx`) and a dialog (`src/registry/ui/dialog/classnames.ts`).
- `src/registry/lib/iso-date.ts` converts ISO `YYYY-MM-DD` strings for calendar and date picker: `formatIsoDate`, `parseOptionalIsoDate`.
- `src/registry/lib/use-controllable-state.ts` holds `useControllableState`, the controlled-or-uncontrolled value hook the stateful components share.
- `src/components/` holds docs-site-only chrome, never a copy of a registry component.
- `src/components/doc-page/` holds the docs page building blocks: `DocPage`, `FoundationPage`, the props and keyboard tables, `CodeBlock`, `Example`, and the parser of `src/registry/ui/<name>/guidelines.md`.
- `src/components/doc-page/doc-page.tsx` is `DocPage`, which renders a component page's sections (Installation, Usage, Examples, Guidelines, Accessibility, API, Notes, Related) in a fixed order.
- `src/components/doc-page/parse-guidelines.tsx` is `parseGuidelines`, which turns a component's `src/registry/ui/<name>/guidelines.md` into the Guidelines section's do and don't rules and checks its links with `isDocRoute`.
- `src/components/doc-page/props-table.tsx` is `PropsTable`, the API table; `src/components/doc-page/field-prop-rows.ts` holds the rows every field page repeats (`fieldLabelRow`, `fieldErrorRow`, `fieldRequiredRow`).
- `src/components/doc-page/field-related-pages.ts` holds the Related entries the field pages share: `fieldsRelatedPage`, `choiceFieldsRelatedPage`, `formRelatedPage`.
- `src/components/doc-page/doc-page-head.ts` is `docPageHead`, the title and description meta that every docs route's head option returns.
- `src/components/doc-page/code-block.tsx` is `CodeBlock`, the highlighted source with its copy button; `highlightCode` in `src/components/doc-page/highlight-code.ts` runs shiki.
- `src/components/doc-page/utils.ts` holds `toConsumerSource`, which rewrites a demo's registry imports (`@/registry/ui/<name>`) into the paths a consumer's project has, and `toAnchorId`.
- `src/components/doc-page/notice-frame.tsx` is `NoticeFrame`, which gives a docs example its own notice provider, used by the dialog and notice pages.
- `src/components/doc-page/frame-preview.tsx` is `FramePreview`, which shows a route from `src/routes/frames/` in an iframe, used by the page header page.
- `src/components/doc-page/status-page.tsx` is `StatusPage`, the layout the not-found and error pages share.
- `src/components/doc-page/types.ts` holds the docs page types: `DocRoute`, `RelatedPage`, `PropRow`, `KeyboardRow`, `GuidelineVerdict`.
- `src/components/docs-shell/` holds the docs layout shell, the error page, and the not-found page.
- `src/components/docs-shell/docs-shell.tsx` is `DocsShell`, the site header, the component sidebar, and the main column with its skip link to `mainContentId`.
- `src/components/docs-shell/error-page.tsx` is `ErrorPage` (its "Try again" button) and `src/components/docs-shell/not-found-page.tsx` is `NotFoundPage`; `src/router.tsx` wires both.
- `src/components/component-sidebar/` holds the docs sidebar of component links.
- `src/components/component-sidebar/component-sidebar.tsx` is `ComponentSidebar`, which lists the foundation pages and the components grouped by category from `componentCatalog` and `foundationPages`.
- `src/components/component-catalog.ts` is `componentCatalog`, every component's route, label, description, category, and search aliases, with `ComponentCategory` and the category names the site shows in `componentCategoryLabels` (Inputs, Data display, Feedback, Surfaces & floating components, Navigation); the sidebar, the search, and the home page overview read it.
- `src/components/component-preview.tsx` is `ComponentPreview`, the overview tile of each component on the home page, keyed by `previewByRoute`.
- `src/components/components-overview.tsx` is `ComponentsOverview`, the home page's component tiles with its "Filter by name, alias, or category" box.
- `src/components/component-search.tsx` is `ComponentSearch`, the "Search components" dialog in the site header; `src/components/search-components.ts` holds `searchComponents` and `groupComponentsByCategory`, which match a query against labels, aliases, and categories.
- `src/components/search-shortcut.ts` decides the keyboard shortcut that opens search and its hint: `isSearchShortcut`, `searchShortcutHint`, `isApplePlatform`.
- `src/components/use-search-param-draft.ts` is `useSearchParamDraft`, which holds the typed draft of a URL search param while its navigation commits, used for the home page filter `q` in `src/routes/_docs/index.tsx`.
- `src/components/site-header.tsx` is `SiteHeader`, the bar holding the wordmark and `ComponentSearch`.
- `src/components/home-intro.tsx` is `HomeIntro`, the home page introduction that links the foundation pages.
- `src/components/foundation-pages.ts` is `foundationPages`, the route, label, and description of each foundation page (Principles, Colours, Typography, Spacing, Radius, Motion, Accessibility, Fields).
- `src/components/doc-routes.ts` is `isDocRoute`, the set of routes the site has, built from `foundationPages` and `componentCatalog`.
- `src/components/contrast-ratios.ts` holds the measured `contrastRatios` and `apcaLightness` that the Colours and Accessibility pages show.
- `src/components/house-sticker.ts`, `src/components/route-sticker.ts`, and `src/components/snapped-pencil-sticker.ts` hold each sticker's label and role-to-class map (`houseStickerRoleClassNames`, `houseStickerLabel`).
- `src/examples/` holds one folder per component of live demo snippets that docs pages show and render: `src/examples/<name>/demo.tsx` is the page's hero preview, `src/examples/<name>/usage.tsx` the Usage source, and every other file one Example.
- `src/routes/` holds the TanStack Router file routes.
- `src/routes/_docs/` holds the docs pages inside the docs layout.
- `src/routes/_docs/index.tsx` is the home page at `/`: `HomeIntro` and `ComponentsOverview`.
- `src/routes/_docs/principles.tsx` is the Principles page, with the feedback rule.
- `src/routes/_docs/colors.tsx` is the Colours page: the palette, the aliases, the group colors, and the contrast ratios.
- `src/routes/_docs/typography.tsx` is the Typography page: Bricolage Grotesque and Onest.
- `src/routes/_docs/spacing.tsx` is the Spacing page, whose `variableRows` list the spacing-shaped tokens such as `--card-spacing` and `--bar-height`.
- `src/routes/_docs/radius.tsx` is the Radius page.
- `src/routes/_docs/motion.tsx` is the Motion page: durations and the spring presets.
- `src/routes/_docs/accessibility.tsx` is the Accessibility page: visible focus, full keyboard paths, and measured contrast.
- `src/routes/_docs/fields.tsx` is the Fields page: what every field shares, the description, the error, and loading.
- `src/routes/_docs/components/` holds one docs page per registry component.
- `src/routes/_docs/components/index.tsx` is the `/components/` route, which `public/_redirects` sends to `/`.
- `src/routes/frames/` holds routes outside the docs layout, embedded in a docs page as an iframe at a viewport width the page cannot have.
- `src/lib/utils.ts` holds the `cn()` helper.
- `src/test/` holds the test setup: `src/test/setup.ts` loads jest-dom and stubs `ResizeObserver`, `IntersectionObserver`, pointer capture, and `scrollIntoView` for jsdom, and `src/test/render-with-router.tsx` is `renderWithRouter` for a component that renders a router link.
- `src/styles.css` holds the theme tokens.
- `docs/adr/` holds the architecture decision records.
- `docs/agents/change-recipes.md` lists the files that move together when a component, an enum member, or a theme token is added, renamed, or removed.
- `docs/agents/docs-page-template.md` gives the component page sections and the format of `src/registry/ui/<name>/guidelines.md`.
- `docs/agents/domain.md` says where the glossary and ADRs live; `docs/agents/issue-tracker.md` says issues are GitHub Issues through `gh`.
- `scripts/` holds the sticker drawing scripts.
- `public/` holds static assets served by the site.
- `.claude/` holds the Claude Code settings, the format-on-edit hook, and the `interface-review` skill.

## Entry points

- `src/router.tsx` creates the router from the generated route tree.
- `src/routes/__root.tsx` renders the HTML document.
- `src/routes/_docs/route.tsx` is the docs layout with the site header.
- `registry.json` lists every registry item and its files.
- `components.json` holds the shadcn aliases.
- `vite.config.ts` configures Vite, Tailwind, and the TanStack Start prerender that crawls links.
- `vitest.config.ts` configures the test runner (jsdom, `src/test/setup.ts`).
- `tsr.config.json` configures `tsr generate`, which writes the route tree.
- `tsconfig.json` configures the TypeScript compiler.
- `pnpm-workspace.yaml` holds the pnpm settings: the release-age delay and the build scripts allowed to run.
- `.oxlintrc.json` configures oxlint, with the `@shadcn/lint` rules (`shadcn/`) and the outtrue rules (`design-system/`).
- `.oxfmtrc.json` configures the formatter.
- `wrangler.jsonc` configures the Cloudflare deploy.
- `package.json` holds the scripts: `dev`, `build`, `registry:build`, `stickers:draw`, `deploy`, `lint`, `format`, `test`, and `check`.
- `.claude/hooks/format-file.sh` formats every file Claude edits with `bun fmt`, wired in `.claude/settings.json`.

## Where to go for a task

- **Add, rename, or remove a component, a component file, an enum member, or a theme token:** `docs/agents/change-recipes.md` lists every file that moves with it.
- **Add or edit a docs page:** `docs/agents/docs-page-template.md` gives the page format.
- **Add a component:** the folder goes in `src/registry/ui/<name>/`, its item in `registry.json`, its entry in `src/components/component-catalog.ts`, its overview tile in `src/components/component-preview.tsx`, and its page in `src/routes/_docs/components/<name>/index.tsx`.
- **Add a component:** its demos go in `src/examples/<name>/`, its preview in `.design-sync/previews/` with its export in `GROUPS` in `.design-sync/prepare.mjs`, and `pnpm check` runs afterwards.
- **Rename or remove a component:** search `.design-sync/previews/` too, because the root type check skips it, and fix the links in other components' `src/registry/ui/<name>/guidelines.md`.
- **Add an example to a component page:** the file goes in `src/examples/<name>/` and is imported as an `Example` in `src/routes/_docs/components/<name>/index.tsx`.
- **Change a component's guidelines (when to use, do and don't):** edit `src/registry/ui/<name>/guidelines.md`; `src/components/doc-page/__test__/parse-guidelines.test.tsx` checks its format and links.
- **Add a search alias or change a component's category or description:** `componentCatalog` in `src/components/component-catalog.ts`.
- **Add a foundation page:** the page goes in `src/routes/_docs/<name>.tsx` and its entry in `src/components/foundation-pages.ts`.
- **Change a theme token:** edit `src/styles.css` and the `theme` item of `registry.json` together.
- **Change a theme token:** a spacing-shaped token also gets a row in `variableRows` in `src/routes/_docs/spacing.tsx`, and a colour change also updates `contrastRatios` in `src/components/contrast-ratios.ts` and the ADR that owns the colour.
- **Change a focus ring, the disabled state, a field label, or the menu item highlight across components:** `src/registry/lib/interaction.ts`, `src/registry/lib/field.tsx`, or `src/registry/lib/menu.ts`, then run every component test with `pnpm test`.
- **Debug a consumer's `shadcn add`, or edit a registry item's `css`, `cssVars`, or imports:** `GOTCHAS.md`.
- **Fix an outtrue (`design-system/`) or `@shadcn/lint` (`shadcn/`) lint error:** `GOTCHAS.md`, and the rules in `node_modules/outtrue/README.md` and `node_modules/outtrue/OPTIONS.md`.
- **Look up a domain term:** `GLOSSARY.md`.
- **Look up a design decision:** `docs/adr/`.
- **Change a sticker's art:** edit its script in `scripts/` and run `pnpm stickers:draw`.
- **Change the site header, search, or sidebar:** `src/components/site-header.tsx`, `src/components/component-search.tsx`, `src/components/component-sidebar/component-sidebar.tsx`, laid out by `src/components/docs-shell/docs-shell.tsx`.
- **Change the deploy config:** edit `~/projects/infra/projects/flyingsalmon/wrangler/wrangler.jsonc` and run `bun run render flyingsalmon` in `~/projects/infra/`, which rewrites `wrangler.jsonc` here.

## Paths you can predict

- A registry component lives in `src/registry/ui/<kebab-name>/`; `CODING_STANDARDS.md` gives the files in the folder.
- A component's tests live in `src/registry/ui/<kebab-name>/__test__/`.
- A component's usage rules live in `src/registry/ui/<kebab-name>/guidelines.md`.
- A component's docs page lives at `src/routes/_docs/components/<kebab-name>/index.tsx`, a folder because a file named like the primitive breaks outtrue's `no-duplicate-primitives`.
- A component's demos live in `src/examples/<kebab-name>/`.
- A test sits in a `<dir>/__test__/` folder beside the file it tests and is named after it, such as `src/registry/ui/avatar/__test__/utils.test.ts` for `src/registry/ui/avatar/utils.ts`.
- A docs-site chrome folder in `src/components/` follows the same folder layout as a registry component.
- A sticker's drawing script is `scripts/draw-<name>-sticker.ts`, and it writes `src/components/<name>-sticker-art.ts`.
- An ADR is `docs/adr/<number>-<title>.md`.

## Commands

- `pnpm install` (run from the repo root) installs dependencies and runs `tsr generate` through `prepare`.
- `pnpm dev` (run from the repo root) serves the docs site on port 3000.
- `pnpm check` (run from the repo root) runs the format check, oxlint, `bun check`, and the tests; run it before committing.
- `pnpm test` (run from the repo root) runs the tests once with vitest; `pnpm test:watch` watches.
- `pnpm lint` (run from the repo root) lints with oxlint; `pnpm format` formats with `bun fmt` and applies oxlint fixes.
- `pnpm build` (run from the repo root) runs `pnpm registry:build` (`shadcn build` into `public/r/`) and then `vite build`; `pnpm preview` serves the build.
- `pnpm deploy` (run from the repo root) deploys the site: it builds and runs `wrangler deploy`.
- `pnpm generate-routes` (run from the repo root) regenerates `src/routeTree.gen.ts`.
- `pnpm stickers:draw` (run from the repo root) regenerates `src/components/house-sticker-art.ts`, `src/components/route-sticker-art.ts`, and `src/components/snapped-pencil-sticker-art.ts`.

## Other repos

- `~/projects/infra/projects/flyingsalmon/main.tf` holds the flyingsalmon.superbrian.dev custom domain; go there to change the domain or anything Cloudflare.
- `~/projects/infra/projects/flyingsalmon/wrangler/wrangler.jsonc` is the source of this repo's `wrangler.jsonc`; go there to change the deploy config.
- `~/projects/hottrip/` is the first consumer: `~/projects/hottrip/apps/web/components.json` and `~/projects/hottrip/apps/prototype/components.json` register `@flyingsalmon`, and `~/projects/hottrip/docs/agents/design-system.md` says how it installs and updates components; go there to see how a change reaches a consumer.

## Places to skip

- Skip `pnpm-lock.yaml`: pnpm writes it from `package.json`, and `.ignore` lists it.
- Skip `src/components/house-sticker-art.ts`: `pnpm stickers:draw` writes it, and `.ignore` lists it.
- Skip `src/components/route-sticker-art.ts`: `pnpm stickers:draw` writes it, and `.ignore` lists it.
- Skip `src/components/snapped-pencil-sticker-art.ts`: `pnpm stickers:draw` writes it, and `.ignore` lists it.
- Skip `src/routeTree.gen.ts`: `tsr generate` writes it, and it is git-ignored.
- Skip `public/r/`: `shadcn build` writes it, and it is git-ignored.
- Skip `dist/`: it is the build output, and it is git-ignored.
- Skip `.design-sync/`, `.ds-sync/`, and `ds-bundle/`: they are design-sync tooling and output, and are git-ignored.
- Skip `node_modules/`, `.wrangler/`, and `.tanstack/`: they are tool caches, and are git-ignored.
