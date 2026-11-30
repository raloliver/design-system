# @amde/design-system

An Angular design system built with Tailwind CSS v4, published as a standalone npm package.

Component library, design tokens, and a Storybook catalogue for building consistent product
interfaces at [AMDE Agência](https://github.com/amdebr).

[![Angular](https://img.shields.io/badge/Angular-22.3-DD0031?logo=angular&logoColor=white)](https://angular.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Storybook](https://img.shields.io/badge/Storybook-10.6-FF4785?logo=storybook&logoColor=white)](https://storybook.js.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

---

## Status

> **Pre-release — not yet on npm.**
> The package is under active development and has not been published. The install command below
> is the intended public contract. See [Roadmap to publication](#roadmap-to-publication) for the
> work still required before `npm install @amde/design-system` resolves.

|            |                                            |
| ---------- | ------------------------------------------ |
| Version    | `0.1.0` (unpublished)                      |
| Angular    | 22.3 (peer range)                          |
| Components | 1 documented (`Button`) — more in progress |
| Tokens     | 50 colour tokens across 5 families         |
| Stories    | 26 across 3 files                          |
| Tests      | Not yet configured                         |

---

## Stack

| Layer           | Choice                                    | Notes                                                                                   |
| --------------- | ----------------------------------------- | --------------------------------------------------------------------------------------- |
| Framework       | **Angular 22.3**                          | Standalone components, signal APIs, zoneless (no `zone.js`)                             |
| Component model | Standalone                                 | No `NgModule`s anywhere in the library; no explicit change-detection strategy       |
| State           | Signal APIs                               | `input()`, `input.required()`, `output()`, `computed()` — no decorators                 |
| Language        | **TypeScript 6.0**                        | `strict`, `strictTemplates`, `noImplicitOverride`, `noPropertyAccessFromIndexSignature` |
| Styling         | **Tailwind CSS 4.3**                      | CSS-first config via `@theme` — there is no `tailwind.config.js`                        |
| Build           | `@angular/build` (esbuild)                | `module: preserve`, `target: ES2022`                                                    |
| Catalogue       | **Storybook 10.6** (`@storybook/angular`) | Addons: a11y, docs, links. Version read from `package.json`                             |
| API docs        | **Compodoc 2.0**                          | Auto-generated to `documentation.json`, consumed by the Storybook docs addon            |
| Changelog       | **Keep a Changelog**                      | `CHANGELOG.md` at the root, rendered as a Storybook page and by npm                     |
| Package manager | npm 10.8                                  | `packageManager` pinned                                                                 |
| Editor          | Prettier 3.8 + EditorConfig               | `printWidth: 100`, single quotes, 2-space indent                                        |

Deliberate non-choices, for now: no `zone.js`, no NgModule, no Karma/Jasmine (the `test` target uses
the Angular `@angular/build:unit-test` builder, which resolves **Vitest** by default).

---

## Installation

```bash
npm install @amde/design-system
```

### Peer dependencies

`@amde/design-system` declares Angular as peers, so it never installs its own copy and always
dedupes against the host application's version.

```json
{
  "peerDependencies": {
    "@angular/common": ">=22.0.0 <23.0.0",
    "@angular/core": ">=22.0.0 <23.0.0"
  }
}
```

Your application also needs Tailwind CSS v4, since the components ship Tailwind utility classes
rather than pre-compiled CSS:

```bash
npm install tailwindcss @tailwindcss/postcss postcss
```

See [Tailwind's Angular install guide](https://tailwindcss.com/docs/installation/framework-guides/angular).

---

## Quick start

### 1. Import the theme

The design tokens are shipped as a stylesheet entry point. Add it once, globally, so every
`--color-*` token is available:

```scss
/* styles.scss */
@use '@amde/design-system/theme.css';
```

This emits the `@theme` layer, the Tailwind base layer, and the utility layer. It must be a global
stylesheet — not a component style — so the generated utilities are visible to every component.

### 2. Use a component

All components are standalone, so import them directly. No module to register.

```ts
import { Component } from '@angular/core';
import { Button } from '@amde/design-system';

@Component({
  selector: 'ads-demo',
  imports: [Button],
  template: `
    <ads-button
      label="Save changes"
      variant="primary"
      size="md"
      icon="check"
      iconPosition="left"
      (pressed)="onSave()"
    ></ads-button>
  `,
})
export class Demo {
  onSave() {
    // handle click
  }
}
```

### 3. Point Storybook at your components

```json
// .storybook/main.ts
import type { StorybookConfig } from '@storybook/angular';

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(ts|tsx|js|jsx|mjs)'],
  addons: ['@storybook/addon-a11y', '@storybook/addon-docs'],
  framework: '@storybook/angular',
};

export default config;
```

```ts
// .storybook/preview.ts
import '../src/styles.scss';
```

---

## Components

### `Button`

Selector: `<ads-button>` · Export: `Button` · Standalone · Signal inputs

Renders a native `<button>` with seven colour variants, four sizes, an optional leading or trailing
inline SVG icon, a loading spinner, a disabled state, and a full-width mode. Icons are inlined as
SVG paths — no icon-font or runtime dependency.

```ts
import { Button } from '@amde/design-system';
```

#### Inputs

| Input          | Type                                                                                    | Default      | Description                                                                  |
| -------------- | --------------------------------------------------------------------------------------- | ------------ | ---------------------------------------------------------------------------- |
| `label`        | `string`                                                                                | _(required)_ | Visible text. Also bound to `aria-label`.                                    |
| `type`         | `'button' \| 'submit' \| 'reset'`                                                       | `'button'`   | Native button type.                                                          |
| `variant`      | `'primary' \| 'secondary' \| 'outline' \| 'info' \| 'danger' \| 'success' \| 'warning'` | `'primary'`  | Colour treatment.                                                            |
| `size`         | `'sm' \| 'md' \| 'lg' \| 'xl'`                                                          | `'md'`       | Padding, font size, icon size, and gap scale together.                       |
| `disabled`     | `boolean`                                                                               | `false`      | Disables the button and suppresses `pressed`.                                |
| `loading`      | `boolean`                                                                               | `false`      | Shows a spinner, sets `aria-busy`, hides the icon, and suppresses `pressed`. |
| `fullWidth`    | `boolean`                                                                               | `false`      | Stretches the button to the container width.                                 |
| `icon`         | `string`                                                                                | `''`         | Name of a built-in icon. Unknown names fall back to `plus`.                  |
| `iconPosition` | `'left' \| 'right'`                                                                     | `'left'`     | Which side the icon sits on.                                                 |

#### Outputs

| Output    | Payload      | Description                                                              |
| --------- | ------------ | ------------------------------------------------------------------------ |
| `pressed` | `MouseEvent` | Emitted on click. **Not** emitted while `disabled` or `loading` is true. |

#### Built-in icons

17 names, all stroke-based 24×24 paths rendered at `currentColor`:

`plus` · `minus` · `check` · `x` · `close` · `arrow-right` · `arrow-left` · `download` · `upload` ·
`trash` · `edit` · `eye` · `heart` · `star` · `search` · `menu` · `settings`

#### Variants

| Variant     | Treatment                                                                          |
| ----------- | ---------------------------------------------------------------------------------- |
| `primary`   | Gradient `--color-primary-500 → 700`, white text, filled focus ring                |
| `secondary` | Gradient `--color-secondary-50 → 100`, dark text, **includes `dark:` classes**     |
| `outline`   | Transparent, `--color-primary-600` border and text, tints on hover                 |
| `info`      | Transparent, neutral `--color-secondary-*` text, tints on hover                    |
| `danger`    | Gradient `--color-danger-500 → 600`, white text                                    |
| `success`   | Gradient `--color-success-500 → 600`, white text                                   |
| `warning`   | Gradient `--color-warning-500 → 600`, white text, `--color-warning-400` focus ring |

#### Examples

```html
<!-- Destructive action -->
<ads-button label="Delete item" variant="danger" icon="trash" iconPosition="left"></ads-button>

<!-- Async submit -->
<ads-button
  label="Saving"
  type="submit"
  variant="success"
  icon="check"
  [loading]="isSaving()"
  fullWidth
></ads-button>

<!-- Disabled -->
<ads-button label="Unavailable" [disabled]="true"></ads-button>

<!-- Icon-only. Pass a real label: it doubles as the accessible name. -->
<ads-button label="Open settings" icon="settings" variant="info"></ads-button>
```

#### Accessibility

- Renders a real `<button>`, so keyboard activation, focus order, and form submission work natively.
- `aria-disabled` and the native `disabled` attribute are kept in sync.
- `aria-busy="true"` is set while `loading`.
- Focus is visible via `focus:ring-2` + `focus:ring-offset-2`, ring colour per variant.
- `button.scss` honours `prefers-reduced-motion: reduce` (spinner and transitions disabled) and
  `prefers-contrast: high` (borders thickened to 2px with a currentColor outline).

> **Known issue — icon-only buttons.** `aria-label` is bound directly to `label`, with no fallback.
> Passing `label=""` emits `aria-label=""`, which leaves the button with an empty accessible name.
> Always pass a non-empty `label`, even when it is visually hidden by your own CSS.

---

## Design tokens

Tokens are defined in a single Tailwind v4 `@theme` block, so every token is simultaneously a CSS
custom property and a generated utility. There is no JavaScript config file and no runtime token
object.

```scss
@use 'tailwindcss';

@theme {
  --color-primary-500: oklch(62.3% 0.214 259.815);
}
```

The token above automatically gives you `bg-primary-500`, `text-primary-500`,
`border-primary-500`, and `var(--color-primary-500)` in plain CSS.

### Colour families

Five families, ten steps each (`50` through `900`), 50 tokens total, all authored in `oklch()` for
perceptually uniform ramps.

| Family      | Role                                      | Steps                                                      |
| ----------- | ----------------------------------------- | ---------------------------------------------------------- |
| `primary`   | Brand actions, links, focus rings         | `50` `100` `200` `300` `400` `500` `600` `700` `800` `900` |
| `secondary` | Surfaces, neutral actions, secondary text | `50` … `900`                                               |
| `danger`    | Destructive and irreversible actions      | `50` … `900`                                               |
| `success`   | Confirmations and positive outcomes       | `50` … `900`                                               |
| `warning`   | Caution states                            | `50` … `900`                                               |

### Extending the theme

Import the library theme first, then override or add tokens in your own `@theme` block. Because both
blocks are the same cascade layer, your values win.

```scss
@use '@amde/design-system/theme.css';

@theme {
  --color-brand-500: oklch(55% 0.2 300);
  --color-primary-500: oklch(55% 0.2 300); /* rebrand primary */
}
```

### Theming notes

- **Spacing, radius, typography, shadows, and breakpoints are not yet tokenised** and still resolve
  to Tailwind's defaults. Adding `--spacing-*`, `--radius-*`, `--font-*`, `--text-*`, and
  `--shadow-*` tokens is on the roadmap.
- **Dark mode is partially wired.** The `secondary` variant uses `dark:` classes, but no
  `@custom-variant dark` is defined, so they currently compile to `prefers-color-scheme` media
  queries and cannot be toggled manually or previewed in Storybook. Register the custom variant to
  take control:

  ```scss
  @custom-variant dark (&:where(.dark, .dark *));
  ```

- Tailwind v4 only emits the theme variables that a generated utility actually references, so
  unused steps are pruned from the build output even though they remain declared in source.

---

## Project structure

```
design-system/
├── .storybook/                  # Storybook config (webpack5 builder + Compodoc wiring)
│   ├── main.ts                  # stories glob, addons, framework
│   ├── preview.ts               # Compodoc JSON, controls, story sort, package parameters
│   └── manager.ts               # sidebar wordmark: package name + version
├── public/                      # Static assets copied verbatim
├── src/
│   ├── styles.scss              # Tailwind import + the entire @theme token block
│   ├── typings.d.ts             # declares that a `*.md` import resolves to a string
│   ├── index.html
│   ├── main.ts                  # bootstrapApplication(App, appConfig)
│   ├── app/                     # Design-system application (library host)
│   │   ├── app.ts / .html       # Root shell — placeholder pointing at playground + Storybook
│   │   ├── app.config.ts        # provideBrowserGlobalErrorListeners, provideRouter
│   │   ├── app.routes.ts        # empty — the host app has no routes
│   │   └── atoms/
│   │       └── button/          # button.ts, button.html, button.scss
│   └── stories/
│       ├── components/buttons/  # button.stories.ts
│       └── pages/
│           ├── welcome/         # welcome.stories.ts — project status dashboard
│           └── changelog/       # changelog.stories.ts — renders CHANGELOG.md
├── projects/
│   └── playground/              # Demo app: one page per component folder (see Development)
├── scripts/
│   └── generate-playground-pages.mjs  # npm run playground:sync
├── angular.json                 # workspace config: design-system + playground projects
├── tsconfig*.json               # strict TS + Angular compiler options
├── CHANGELOG.md                 # Keep a Changelog — single source of truth for releases
└── documentation.json           # Compodoc output, consumed by Storybook docs
```

Components follow an **atomic** taxonomy, mirroring Brad Frost's classification:

| Tier      | Location             | Definition                             | Status      |
| --------- | -------------------- | -------------------------------------- | ----------- |
| Atoms     | `src/app/atoms/`     | Cannot be broken down further          | `Button`    |
| Molecules | `src/app/molecules/` | Composition of 2–3 atoms               | Not started |
| Organisms | `src/app/organisms/` | Composed sections with their own state | Not started |

---

## Development

### Prerequisites

- Node.js 20.19+ (or 22.12+)
- npm 10.8 (`npm@10.8.2` is pinned via `packageManager`)

```bash
npm install
```

### Scripts

| Script                    | Command                                        | What it does                                                          |
| ------------------------- | ---------------------------------------------- | --------------------------------------------------------------------- |
| `npm start`                | `ng serve`                                     | Dev server for the design-system app (library host) on `http://localhost:4200` |
| `npm run playground`       | `ng serve playground`                          | Playground dev server with one demo page per component on `http://localhost:4200` |
| `npm run build`            | `ng build`                                     | Production build into `dist/design-system`                            |
| `npm run build:playground` | `ng build playground`                          | Production build of the playground into `dist/playground`             |
| `npm run watch`           | `ng build --watch --configuration development` | Incremental unoptimized rebuild                                       |
| `npm test`                | `ng test`                                      | Unit tests via `@angular/build:unit-test` (Vitest) — **no specs yet** |
| `npm run typecheck`       | `tsc -p .storybook/tsconfig.json --noEmit`     | Type-checks app code, stories, and the Storybook config               |
| `npm run playground:sync` | `node scripts/generate-playground-pages.mjs`   | Generates a demo page + route for every component folder in `src/app` |
| `npm run storybook`       | `ng run design-system:storybook`               | Storybook on `http://localhost:6006`                                  |
| `npm run build-storybook` | `ng run design-system:build-storybook`         | Static Storybook into `storybook-static/`                             |
| `npm run version:patch`   | `npm version patch`                            | Bump `0.1.0` → `0.1.1`, commit, and tag                               |
| `npm run version:minor`   | `npm version minor`                            | Bump `0.1.0` → `0.2.0`, commit, and tag                               |
| `npm run version:major`   | `npm version major`                            | Bump `0.1.0` → `1.0.0`, commit, and tag                               |
| `npm run ng`              | `ng`                                           | Pass-through to the Angular CLI                                       |

Both Storybook targets run **Compodoc** first and write `documentation.json` to the repo root, so
the Storybook docs addon picks up source and description tabs automatically.

### The playground project

Component demos live in their own Angular project, `projects/playground`, registered in
`angular.json` next to `design-system`. Its purpose is to test a component in isolation before it
reaches Storybook: one demo page per component folder under `src/app/<tier>/<name>`, routed at
`/<tier>/<name>` (e.g. `/atoms/button`), plus a home page at `/home` that lists every demo.

```bash
npm run playground
```

Serves the playground at `http://localhost:4200` (pass `-- --port 4201` if 4200 is busy). It
imports the components through the TypeScript path alias `@design-system/*` → `src/app/*` (see
`projects/playground/tsconfig.app.json`) and registers `src/styles.scss` as a second global style,
so demos render with the exact design-system theme — tokens are never copied.

New component folders are picked up by a small generator:

```bash
npm run playground:sync
```

It scans `src/app/{atoms,molecules,organisms}`, creates a seed page at
`projects/playground/src/app/demo/<tier>/<name>/` for each component folder (written once and
never overwritten), and regenerates `demo/inventory.ts` and `demo/demo.routes.ts` so the page
appears on the home page and under its route. Enrich the seed pages with real demos; re-running
the generator keeps your edits.

The design-system app itself (`npm start`) no longer hosts a gallery: its root page is now a
placeholder that points at the playground and Storybook.

### Storybook

```bash
npm run storybook
```

- **Welcome** story is a project dashboard: package name and version, stack, component inventory,
  every colour swatch, the coding conventions, available commands, and a list of known gaps.
- **Changelog** renders `CHANGELOG.md` as a docs-only page. The file is imported as a raw string
  (Storybook's webpack config maps `.md` to `asset/source`) and converted with `marked`, so the
  page can never drift from the file on GitHub or the notes npm shows.
- **Atoms/Button** documents all 24 stories — one per variant and size, icon placement, icon-only,
  disabled, loading, submit/reset, full width, plus composed patterns (`SaveAndCancel`,
  `ActionButtons`, `SizeComparison`, `VariantShowcase`).
- `@storybook/addon-a11y` is registered, so every story is scanned in the a11y panel.

The version appears in three places, all derived from the single `version` field in
`package.json` — there is no second copy to forget:

| Where                   | How                                                                                              |
| ----------------------- | ------------------------------------------------------------------------------------------------ |
| Sidebar header wordmark | `.storybook/manager.ts` reads `package.json` at build time and passes `brandTitle` to `create()` |
| Welcome dashboard       | The first row of the stack table                                                                 |
| Changelog page header   | Rendered above the imported markdown                                                             |

> There is no toolbar version tag. The community `storybook-version` addon was evaluated and
> rejected: its own manifest declares `"unsupportedFrameworks": ["vue", "angular"]`, its tag is a
> React component, and its CJS `manager` entry fails to resolve under Storybook 10's esbuild
> bundler. The sidebar wordmark covers the same need with zero dependencies.

### Type checking

`tsconfig.json` is strict across the board — `strict`, `strictTemplates`, `noImplicitOverride`,
`noPropertyAccessFromIndexSignature`, `noImplicitReturns`, `noFallthroughCasesInSwitch`,
`isolatedModules`.

`tsconfig.app.json` covers all of `src/**/*.ts`, stories included, so `ng build` type-checks the
whole catalogue. The Changelog page imports `CHANGELOG.md`, which has no loader in the esbuild
application builder — that is fine, because `main.ts` never reaches a story, so the import is
type-checked but never bundled. TypeScript needs to know a `.md` import resolves to a string, which
`src/typings.d.ts` declares for the whole project.

`npm run typecheck` runs `tsc` against `.storybook/tsconfig.json` instead. That config exists to
cover the two Storybook entry points — `preview.ts` and `manager.ts` — which live outside `src/` and
are therefore not in any application project. It is the check to run before opening a pull request,
since `ng build` alone will not catch a mistake in either file.

### Formatting

Prettier with `printWidth: 100`, `singleQuote: true`, and the `angular` parser for `.html`.

```bash
npx prettier --write .
```

---

## Conventions

1. **Signals, not decorators.** Use `input()`, `input.required()`, `output()`, and `computed()`. No
   `@Input`, `@Output`, or `ngOnChanges` in new components.
2. **No explicit change-detection strategy.** Components rely on signal inputs and zoneless;
   Angular 22's default (`Eager`) is enough, so never set `changeDetection` explicitly.
3. **Standalone only.** No `NgModule`. List dependencies in the component's `imports` array.
4. **Tailwind classes in the component, tokens in `styles.scss`.** Variant and size styling is
   driven by `Record<Variant, string[]>` lookup maps, not `@Input`-driven conditionals. Never hardcode
   a colour that already exists as a token.
5. **No `tailwind.config.js`.** Tailwind v4 is configured CSS-first via `@theme`.
6. **Class names do not need the `ads-` prefix** in a consuming app — Angular's emulated
   encapsulation scopes component styles automatically.
7. **Suppress events when inactive.** Guard `output.emit()` behind a computed `isInactive` so
   `disabled` and `loading` never fire.
8. **Keyboard and motion are not optional.** Every interactive component needs a visible focus ring,
   a real ARIA mapping, and `prefers-reduced-motion` handling.
9. **Storybook is part of done.** A new component ships with `autodocs`, an `argTypes` table, and
   stories for every variant.

---

## Versioning and releases

The project follows [Semantic Versioning](https://semver.org/) and
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/). `CHANGELOG.md` at the repo root is the
single source of truth for release notes — the Storybook **Changelog** page and the npm package page
both render it, so notes are never written twice.

### Between releases

Add work to the `## [Unreleased]` section of `CHANGELOG.md` as you go, grouped under
`### Added`, `### Changed`, `### Fixed`, `### Deprecated`, or `### Removed`. Commit it as you would
any other change. Nothing else needs to happen until you are ready to cut a release.

### Cutting a release

```bash
# 1. Rename "## [Unreleased]" to "## 0.2.0" in CHANGELOG.md, add today's date,
#    and add a fresh empty "## [Unreleased]" section above it.
#    Also update the compare links at the bottom of the file.
npx prettier --write CHANGELOG.md

# 2. Commit the changelog.
git add CHANGELOG.md
git commit -m "Changelog: 0.2.0"

# 3. Bump package.json, commit, and tag. npm refuses to run if the tree is dirty,
#    which is what forces step 2 to happen first.
npm run version:minor

# 4. Verify, then publish.
npm run typecheck
npm run build-storybook
npm publish
git push --follow-tags
```

`npm run version:minor` delegates to `npm version`, which updates the `version` field in both
`package.json` and `package-lock.json`, creates a release commit, and tags it `v0.2.0`. Use
`version:patch` for a bug fix and `version:major` for a breaking change — a major bump here should
always coincide with renaming the selector prefix or changing an input's type or default.

A `prepublishOnly` script runs `npm run typecheck`, so a publish cannot ship a build that does not
compile.

### What a release gives you for free

Because every version display reads `package.json`, cutting a release updates the sidebar wordmark,
the Welcome dashboard, and the Changelog page header on the next Storybook build. There is no
version string to find and update by hand anywhere else.

---

## Roadmap to publication

Everything below is required before `npm publish` will succeed. Items are ordered roughly by
dependency.

### Packaging

- [ ] Add `ng-packagr` and a `library` project target to `angular.json` (currently
      `"projectType": "application"`)
- [ ] Create `ng-package.json` with a `dest` and an allow-list of entry points
- [ ] Add a `public-api.ts` barrel — there is **no** public entry point today, so nothing is
      importable from the package root
- [ ] Replace `"private": true` (the `0.1.0` version is already set)
- [ ] Add `peerDependencies` for `@angular/core` and `@angular/common`; move the Angular packages
      from `dependencies` to `peerDependencies`
- [ ] Add `exports`, `main`, `module`, `types`, `sideEffects`, `files`, and `publishConfig` to
      `package.json`
- [ ] Expose the stylesheet as a subpath export (`@amde/design-system/theme.css`) so the `@theme`
      tokens are reachable
- [ ] Add `LICENSE` (MIT) and `CONTRIBUTING.md` — `CHANGELOG.md` already exists
- [ ] Add `repository`, `bugs`, `homepage`, `keywords`, `author`, `description`, and `engines` fields
- [ ] Exclude `documentation.json` (54 KB of generated output) from the published tarball
- [ ] Enable the npm two-factor requirement and confirm the publish token has the right access

### API quality

- [ ] Export the `ButtonVariant` and `ButtonSize` types — they are currently module-local, so
      consumers cannot type a variant string
- [x] Decide on the selector prefix: `ads-` is the chosen prefix — applied to every selector on
      2026-11-30 (`ads-button`, `ads-root`), with `prefix: "ads"` set in `angular.json`
- [ ] Rename `Button` → `ButtonComponent` to follow the Angular naming convention
- [ ] Move components out of `src/app/` into a library-appropriate path

### Gaps in the current implementation

- [ ] **Dark mode** — add `@custom-variant dark` and add a Storybook background/global decorator so
      the `secondary` variant's `dark:` classes can actually be previewed
- [ ] **Icon-only accessibility** — add a fallback so an empty `label` cannot produce an empty
      accessible name
- [ ] **Tokens** — add `--spacing-*`, `--radius-*`, `--font-*`, `--text-*`, and `--shadow-*` so the
      design system is fully self-describing rather than half Tailwind-default
- [ ] **Tests** — no spec files exist. Add Vitest and cover the disabled/loading event-suppression
      and the variant/size class maps
- [ ] **Storybook test runner** — `@storybook/test-runner` and interaction tests, so a11y and
      behaviour are asserted rather than only displayed
- [ ] **Linting** — no ESLint configuration in the repo yet
- [ ] **CI** — no GitHub Actions workflow; build, test, and storybook should gate every push
- [ ] **Molecules and organisms** — the `molecules/` and `organisms/` tiers do not exist yet

---

## Contributing

Contributions are welcome. Please read the [Conventions](#conventions) section first — they are
enforced by code review, not tooling.

1. Fork the repository and create a feature branch.
2. Add or update the component under the correct atomic tier.
3. Register every variant, size, and state in Storybook with `autodocs`.
4. Add a `## [Unreleased]` bullet to `CHANGELOG.md` describing the change, if it is user-facing.
5. Run `npm run typecheck` and `npm run build` — together they cover the app, the stories, the
   Storybook entry points, strict template type checking, and the production bundle.
6. Run `npx prettier --write .` and open a pull request describing the change and its rationale.

Component commits follow the pattern `Atom Button: <what changed and why>`. Stories and docs
commits use `Storybook <what was documented>`. Changelog edits use `Changelog: <what changed>`.

---

## License

MIT © 2026 AMDE Agência

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and
associated documentation files (the "Software"), to deal in the Software without restriction,
including without limitation the rights to use, copy, modify, merge, publish, distribute,
sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial
portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT
LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN
NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
