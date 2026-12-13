# Working on Aitheras

Instructions for coding assistants (Claude Code, Cursor, Copilot, Codex) changing this theme.
Read this before changing anything: it describes how the code is put together, so a change
follows the conventions the codebase already has. People can read it as a quick tour of the
code. The README covers setup and the content files.

## What this project is

An Astro 7 theme with Tailwind CSS v4. Static output: no adapter, no server, no database, no
client-side framework, no cookies. Small scripts only where CSS cannot do the job.

## Rules

1. **Text lives in content, never in components.** A user-facing string goes in
   `src/content/copy/en.json` (read with `genericCopy` from `@/lib/copy`), in
   `src/content/settings/site.json`, or in a content collection. A component that contains a
   sentence is a bug. A new copy key also goes in `copy.schema.json` and the `GenericCopy`
   type in `src/models/generic-copy.ts`.
2. **Colours go through roles.** Components use role utilities (`bg-surface`, `text-muted`,
   `border-border`), never a palette name or a hex value. Colour values live only in
   `src/styles/palette.css`; `global.css` maps them to roles. A new pair that meets on screen
   needs a contrast of 4.5:1 for text (3:1 for large text and borders); measure it.
3. **Settings hold values, `src/lib/` holds code.** `src/config/*.ts` and `site.json` contain
   values and a short comment per setting saying what it controls. Logic goes in `src/lib/`.
   Types go in `src/models/`, one file per type, kebab-case.
4. **Comments describe a technical fact.** A browser quirk, a spec clause, why a rule exists.
   Leave out who uses the theme, what the demo tutor is like, or how to write copy: that is
   the README's job.
5. **Schemas are strict.** Sections use `z.strictObject`, so a misspelled field fails the
   build with the page, the section's position and the field. Keep them strict. A new
   optional field gets a default where one makes sense.
6. **Fix a failing check, or record an exception.** `src/config/checks.ts` takes exceptions,
   each with a reason, and prints them on every build. Keep the check scripts in `scripts/` as
   they are.
7. **TypeScript is strict.** No `any`, no non-null assertions to silence the compiler.
8. **Accessibility is part of done.** WCAG 2.2 AA: one `h1` per page (the renderer assigns
   levels, see below), alt text on every content photo, an accessible name on every list in a
   section (`aria-label`, usually the section heading), targets of at least 24 by 24 pixels,
   visible focus. Lists inside a named `nav` take no extra name.

## Where things go

| You are adding                              | It goes in                                                       |
| :------------------------------------------ | :--------------------------------------------------------------- |
| A user-facing string used in several places | `src/content/copy/en.json`, its schema and `GenericCopy`         |
| A detail of the business: name, phone, nav  | `src/content/settings/site.json` and `site.schema.json`          |
| A page                                      | `src/content/pages/<slug>.md`, a list of sections; no route file |
| A level (the services collection)           | `src/content/services/<slug>.md`, see `_template.md`             |
| A note (the blog collection)                | `src/content/blog/<slug>.md`, see `_template.md`                 |
| A review                                    | `src/content/reviews/<slug>.md`, see `_template.md`              |
| A colour                                    | `src/styles/palette.css`, then a role in `global.css`            |
| A setting the code depends on               | `src/config/*.ts`, with a comment                                |
| A type                                      | `src/models/<name>.ts`                                           |
| A function                                  | `src/lib/<name>.ts`                                              |
| A small reusable part (button, heading)     | `src/components/ui/`                                             |
| A building block (card, list, form)         | `src/components/elements/`                                       |
| Page chrome (header, footer, bars)          | `src/components/layout/`                                         |
| A section type                              | `src/components/sections/`, see "Adding a section type"          |
| A buyer's own section                       | `src/custom/sections.ts` and components beside it                |

The `@/` alias points to `src/`. Use it for every import across folders.

## How pages are built

- A page in `src/content/pages/` is front matter with a `sections` list. `SectionRenderer`
  renders each entry through `section-registry.ts`.
- **Heading levels are assigned by position.** The first section with a heading gets the `h1`,
  the rest `h2`, and their items one level below. A section receives `headingLevel` and passes
  it to `Heading` (`level` for the tag, `looksLike` for the size). An explicit
  `headingLevel: 1` in content does not count as the page's `h1`, so avoid it.
- **Links in content** take `page:` (a page by file name), `site:` (`reserve`, `email` or
  `phone` from `site.json`) or `href:`. `actionHref` and `section-action.ts` resolve them.
- **Level pages** (the services collection) have a fixed frame in
  `src/pages/[services]/[service].astro`: `hero-headline` at `size: compact` with the level's
  `label` large and its title in handwriting, then the file's Markdown and sections, then
  `NeighbourLinks` to the level below and above. The URL segment comes from
  `routeConfig.paths.services` (`levels`). A booking button (`site: reserve`) in a level's
  sections opens the form with that level as its topic.
- **Notes** (the blog collection) are listed by the `posts` section, which fills
  `PostListSection` from `src/lib/blog.ts`. `src/pages/[blog]/` builds the list, a page per topic and
  a page per note; the URL segment is `routeConfig.paths.blog` (`notes`).
- **A highlight's `service`** is a file name checked by the section: a missing one is shown
  without its link, with a `console.warn` in the build, so the site still builds after
  `npm run reset-demo`.
- **Text in another language** carries its `lang`: `headingLang` on a heading, `titleLang` on
  a note, `lang` on a conversation, `<span lang="el">` in Markdown. Screen readers switch voice
  on it.
- **Sections and their entries.** Most sections (hero-headline, story, photo-list,
  conversation, highlights, promises, invitation, posts) take their links resolved, and the
  header and footer take their details as props. The `*Entry.astro` files in
  `src/components/sections/` and `SiteHeader.astro` and `SiteFooter.astro` fill them: they
  resolve `site:` and `page:` links and read `site.json` and the copy file.
- Background `primary` (the `.band-primary` class) turns the roles around inside a section. It
  redefines the palette variables too, because `@theme inline` makes utilities read them
  directly.

## Adding a section type

1. A schema in `src/lib/section-schema.ts`, added to the union.
2. The component in `src/components/sections/`, with
   `type Props = Extract<PageSection, { type: "your-type" }>;`. Wrap the content in `Section`
   (spacing and background) and `Container` (width and grid), as the other sections do.
3. An entry in `src/components/sections/section-registry.ts`.

A section with an empty data source renders nothing, never an empty box. A buyer's own types
go in `src/custom/sections.ts` instead, which theme updates leave alone.

## Styling

| What                                                               | Where                                                  |
| :----------------------------------------------------------------- | :----------------------------------------------------- |
| Colour values                                                      | `src/styles/palette.css`                               |
| Roles, fonts, element defaults, prose, button labels, kicker, band | `src/styles/global.css`                                |
| A component's layout, spacing and type sizes                       | Tailwind classes in its markup                         |
| A component's special parts: pseudo-elements, states, `:has()`     | a scoped `<style>` block in the component              |
| Shared movement: transitions, the hero, reveals, button fills      | `src/styles/motion.css`                                |
| One component's movement                                           | `src/styles/motion/<component>.css`, imported by it    |
| The enquiry form's fields                                          | `src/styles/form.css`, imported by `EnquiryForm.astro` |

- A scoped `<style>` reaches the component's own markup, including classes and data
  attributes a script adds later. Elements a script creates, and markup passed in through a
  slot, need `:global()`.
- Visual variants use a lookup object (`variantClasses[variant]`), not conditional class
  strings.
- States are data attributes (`data-variant`, `data-current`), not modifier classes.
- Class names belong to their component: `.hero-headline-photo`, `.photo-list-frame`.

## Motion

`level` in `src/config/motion.ts` is `"full"`, `"css"` or `"none"`, written on
`<html data-motion>`.

- How a thing looks at rest goes in its component or `global.css`; how it moves goes in a
  motion file. Every effect must end in the state the page shows without it.
- A component imports its motion as `import "@motion-style/<component>.css"` and its script as
  `@motion-script/<name>`. `astro.config.mjs` points these aliases at the real files, or at
  empty stand-ins (`motion-none.css`, `src/lib/motion/off.ts`) when the level leaves them out.
- Visitors who ask for reduced motion see the end states. Any pulse or repeat stops within 5
  seconds.
- **The reveal on scroll** (`data-reveal`, set visible with `is-visible` by the script in
  `Layout.astro`) has failsafes, not a timer: no `IntersectionObserver` or an error in the setup
  shows everything at once, a CSS safety net shows what waits after
  `revealScriptTimeout`, and reaching the bottom of the page reveals anything an observer
  missed. `data-reveal-late` (on the element or a parent) starts a reveal further into the
  view.
- Lists that rise one after another use `--item-index` on each item; `--stack-offset` and
  `--stack-speed` tune them per list in `motion.css`.
- **The hero comes in on load,** in CSS only (`motion.css`): the headline rises, the
  handwriting is written, the text follows, and the round photos fade in inside their frames,
  which carry the ring and fill from the start.

## Before you finish

```bash
npm run verify
```

Runs the template check, `astro check`, ESLint and Prettier, then builds, which runs the
heading outline check. Check its exit code: all must pass. For a
visual change, also look at the page at a phone width and a desktop width.

## Things that look wrong but are deliberate

- `@theme inline` in `global.css`. Utilities read the palette variables directly, which is why
  `.band-primary` redefines palette variables as well as roles.
- `Photo.astro` renders `<picture class="contents">`, and `global.css` sets
  `source { display: none }`. The picture box leaves the layout so the `img` is the grid or
  flex item; the `source` elements would otherwise take a slot and a gap.
- `Button` is used by the header and the phone menu with `size="sm"` and `class`.
- `.button-label` lives in `global.css`, not in `Button.astro`: the header, the footer and
  several sections use it too. Its hover (a fill from left to right) also lives there, per
  variant through `data-variant`; `Button` itself has no hover colour.
- The enquiry form's status region is empty until sending fails; the script copies the
  message in from a `<template>`. A message inside a hidden status region gets read out by
  some screen readers, and an inserted one is announced more reliably.
- The form's dropdowns start with an option that has text ("Choose one"), muted until a real
  choice is made. An empty option has no accessible name, and a required `select` needs that
  first empty value.
- Lists in Markdown content get an `aria-label` from the heading above them, through
  `src/lib/list-labels-plugin.ts`, a plugin for Astro's Markdown processor set up in
  `astro.config.mjs`.
- `main` has an `aria-label` from the page title.
- Day and month names come from `Intl` in the site's locale; codes (`mon`, `jan`) are what the
  files store. The structured data asks `dayName(day, "en-US")`, because schema.org expects
  English day names.
- Headings set `font-synthesis-weight: none` and `font-synthesis-style: none`: Commissioner
  has no italic, and the browser would otherwise fake a slant.
- The word reveal of `h2` headings wraps the split words in an `aria-hidden` span and adds the
  whole heading once in a `sr-only` span: screen readers read words in separate spans one by
  one. A heading with a link is not split.
- One focus ring for everything a keyboard reaches (`global.css`): 2px in the text colour,
  which always contrasts with its own background; a filled button takes its fill colour.
- The hero's headline is sized in CSS from its length in characters and
  `--hero-headline-char`, the font's average character width, up to `--hero-headline-max`:
  no script measures it, so it never jumps.
- `tabular-nums` is applied where figures line up, not on `body`: a tabular setting widens
  some characters in running text.
- `HeroHeadlineSection` clips sideways only (`overflow-x: clip`), so its round photo can hang
  over the bottom edge into the next section.
- Page transitions are CSS only (`@view-transition`). Browsers without support load the next
  page as usual.
- `public/_headers` sets security and caching headers for Netlify and Cloudflare, `vercel.json`
  the same for Vercel. Keep the two alike. `wrangler.jsonc` makes Cloudflare serve `dist/` as
  static assets.
- `astro.config.mjs` imports `src/lib/load-env.ts` first. Astro loads `.env` for the pages,
  but not before the config reads the settings, so without it `SITE_URL` in `.env` would miss
  the sitemap and robots.txt. Keep that import at the top.
