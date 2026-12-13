# Aitheras

Built with [Astro](https://astro.build) + [Tailwind CSS](https://tailwindcss.com).
A free Astro theme for solo practitioners: people who are the business, such as tutors,
coaches, therapists, music and yoga teachers. Their site is small: who they are, what they
offer, how a session works, and a way to get in touch.

The site sells the person: a large headline in their own words, their story, what a session
sounds like, and one step on every page, a free first conversation.

The demo is Eleni Aitheras, a fictional Greek tutor in Astoria, Queens, who teaches on Zoom and
at her kitchen table. Her headlines are in Greek, with the English in her handwriting under
them.

Aitheras is free. Usage is governed by the license in `LICENSE.txt`. In short: build and sell as
many sites as you like; the theme itself is not to be resold or redistributed.

**Documentation and support.** The full guide, with every setting and section, lives on
[Groundwork](https://groundwork.jipjip.com/products/aitheras/). Found a bug or have a question?
Open an issue on GitHub. This repository is updated once per release, so pull requests are not
merged; a fix you suggest comes in through the next release.

Structured data for search engines (the business, its levels, the FAQ, reviews and each note)
is built in and filled from your content. **Out of the box**, this site is built for:

- performance (near 100/100 on PageSpeed)
- accessibility (WCAG 2.2 AA; text in another language is marked for screen readers)
- SEO: valid heading structure, semantic HTML, JSON-LD, sitemap, robots.txt
- privacy: cookieless, collecting only what a visitor types into the form, so the site works
  without a cookie banner
- AI crawlers: clean semantic markup and structured data are easy for AI tools to read, too

## What Aitheras is

**A static website.** Aitheras builds plain HTML pages, quick to load and cheap to host. It has
no login or secure area of its own.

**A demo to show a finished site.** Its levels, notes, reviews and prices are examples; your
own take their place (see "Demo content" below).

**Pages built from sections.** Every page is a Markdown file with a list of sections. Levels
and notes are collections, each with a page of its own.

## Getting Started

### Installation

You need [Node.js](https://nodejs.org) 22.23.4 or newer installed.

1. Download and extract the zip file, or use the repository's "Use this template" button.
2. Open the folder in a terminal and run `npm install` to install the packages.
3. Run `npm run dev` to start the local dev server.
4. Open `http://localhost:4321` in your browser. The demo site should load.

See "Commands" below for the full list of available scripts.

### Remove demo files / start with a clean project

Aitheras ships with a full working demo: 5 levels, 6 notes and 3 reviews. It's there so you can
see a finished site before you touch anything.

When you're ready to start your own site, run:

```bash
npm run reset-demo
```

This deletes all demo levels, notes and reviews. It resets `src/content/settings/site.json` to
placeholder values and empties the contact form's topics, which name the demo levels.

In the pages in `src/content/pages/` it removes only the lines that link to the deleted levels:
the `service` of each highlight on the homepage and the levels page. Their text stays, as do the
photos and the favicon: those need your own words and photos, so you edit them by hand. The site
builds and passes every check after the reset. When you add your own levels, link them from the
highlights again with `service`. A name without a file is shown without its link, and the build
output says which one.

It only deletes demo files and rewrites `site.json`, so it's safe to skip if you'd rather
replace the demo content piece by piece. An empty collection is a supported state: the notes
page then says there are no notes yet, and the reviews section leaves itself out.

## Project structure

```text
/
├── public/               static files served as-is (robots.txt is generated)
├── src/
│   ├── assets/
│   │   ├── brand/        an optional logo mark
│   │   └── images/       images processed by Astro's image pipeline
│   ├── components/
│   │   ├── elements/     building blocks (cards, lists, the form, schema and meta)
│   │   ├── layout/       page chrome (header with the phone menu, footer, notice bar)
│   │   ├── sections/     the section types, their registry, Section and SectionRenderer
│   │   └── ui/           small reusable parts (Button, Heading, Photo)
│   ├── config/           settings the code depends on (site, route, seo, form, motion, checks)
│   ├── content/          content collections, settings/site.json and the copy file
│   ├── custom/           your own section types (sections.ts), left alone by updates
│   ├── icons/            your own SVG icons, beside the Phosphor set
│   ├── layouts/          the page layout
│   ├── lib/              helpers
│   ├── models/           TypeScript types for props and settings
│   ├── pages/            routes (file-based routing)
│   └── styles/           global.css, palette.css, motion.css and their companions
├── scripts/              dev-only scripts (the checks, reset-demo), kept out of the site
├── AGENTS.md             instructions for AI coding assistants
├── CLAUDE.md             one line that loads AGENTS.md, for every Claude Code version
├── astro.config.mjs
├── tsconfig.json
└── package.json
```

The `@/` shortcut points to the `src/` folder. Example:
`import Button from '@/components/ui/Button.astro'`.

### Working with an AI coding assistant

`AGENTS.md` tells an AI coding assistant (Claude Code, Codex, Cursor, Copilot and others) how
the theme is built: where settings, content and styles go, how pages and sections work, and
which checks to run before a change is done. Many assistants read it on their own; point the
others to it. `CLAUDE.md` only imports it (`@AGENTS.md`), so Claude Code reads it too, in older
versions and when you add your own notes to `CLAUDE.md` under that line. Keep it up to date when
you change the structure, so the assistant keeps working the way the theme does.

## Commands

All commands are run from the project root:

| Command                   | Action                                      |
| :------------------------ | :------------------------------------------ |
| `npm install`             | Install dependencies                        |
| `npm run dev`             | Start local dev server                      |
| `npm run build`           | Build production site to `./dist/`          |
| `npm run preview`         | Preview the production build locally        |
| `npm run check`           | Type-check the project (`astro check`)      |
| `npm run lint`            | Lint `.js`/`.ts`/`.astro` files with ESLint |
| `npm run format`          | Format the project with Prettier            |
| `npm run format:check`    | Check formatting without writing changes    |
| `npm run reset-demo`      | Delete demo content and reset the settings  |
| `npm run check:headings`  | Check the heading outline of every page     |
| `npm run check:templates` | Check the `_template.md` files              |
| `npm run verify`          | Run everything above, then build            |

## Build checks

Two checks answer questions you would otherwise have to remember to ask.

| Check       | What it catches                                                                   |
| :---------- | :-------------------------------------------------------------------------------- |
| `headings`  | A page with no `h1`, more than one, or a skipped level                            |
| `templates` | A `_template.md` whose active front matter points at an entry that does not exist |

`npm run build` runs `headings`, because it needs the built site. `npm run verify` runs both
plus the type check, the linter and the formatter, and then builds. Run `verify` before you
deploy.

**When a check is wrong.** Sometimes it is. `src/config/checks.ts` gives each check a
`severity` of `"error"`, `"warn"` or `"off"`, and a list of exceptions. Every exception needs a
reason, and accepted exceptions are printed on every build, so a decision you made once stays
visible instead of quietly becoming permanent. Set `showAccepted: false` to hide that list;
each check's summary still counts the accepted ones.

## Where settings live

Settings are split by who owns the decision.

| File                             | Holds                                                                        |
| :------------------------------- | :--------------------------------------------------------------------------- |
| `src/content/settings/site.json` | You: name, phone, email, town, hours, nav, social, rating, the main action   |
| `src/content/copy/en.json`       | Wording used in more than one place: header, footer, form, levels, notes     |
| `src/config/site.ts`             | Language, region, hour cycle, schema.org business type                       |
| `src/config/route.ts`            | `trailingSlash`, and the URLs of the levels (`/levels`) and notes (`/notes`) |
| `src/config/seo.ts`              | `aiCrawlers`                                                                 |
| `src/config/form.ts`             | Which service the contact form posts to                                      |
| `src/config/motion.ts`           | How much motion the site ships, and the pause between items that fade in     |
| `src/config/checks.ts`           | Which build checks run, and what they are allowed to ignore                  |

Everything in `site.json` is something you know by heart, and the schema next to it explains
each key in your editor. Everything under `src/config/` changes how the code behaves; most of it
is set once at launch.

## Making it your own

The demo content is there to show what a finished site looks like. Work through these steps in
order.

### Step 1: Your details

Open `src/content/settings/site.json` and update the values: your name, phone number, town,
hours and so on. The schema beside it, `site.schema.json`, tells your editor what each key is
for and warns you about a missing or misspelled one as you type.

Four choices live in `src/config/site.ts`: `locale` and `region`, `hourCycle` (6:30 PM or
18:30), and `businessType`, the schema.org type for search engines (suggestions in
`src/models/business-type.ts`). The demo uses `LocalBusiness`, which fits tutors and coaches.

**Address**: if you work from home, leave `street` and `postalCode` empty: the site then shows
only your town, and the contact page shows `directions` under it, such as "I send you the
address when we plan your first lesson". With a street, a "Get directions" link appears.

**Hours**: `hours` holds one schedule, or several named ones such as Lessons and Office. Days
outside every schedule show as closed, and a `note` goes under them ("By appointment"). A
schedule for part of the year takes `months`, the first and last month: `["mar", "oct"]`. A
one-off break goes in the notice bar instead.

**Main action**: `actions.reserve` is where every booking button leads ("Plan a first
conversation" in the demo): the header, the phone menu, the heroes and any section button with
`site: reserve`. The demo points it at the contact page, where the form is; a booking button
on a level's page then picks that level as the form's topic. Leave it out, and those buttons
go.

**Licence and disclosures**: `licence` takes a licence or registration in one line, if your work
needs one, such as a therapist's state licence. `disclosures` takes further lines for the foot
of every page.

**Domain**: `url` (used for the sitemap, robots.txt, canonical tags and Open Graph URLs). A
`SITE_URL` environment variable, set on your host or in `.env`, overrides `url`, so one copy of
the code can be deployed to several addresses, such as a staging and a live site. A value set on
the host wins over the one in `.env`.

**Sharing image**: `ogImage` lives in `public/` rather than `src/assets/`, because social
platforms need one fixed image address. Make it 1200 by 630 pixels.

### Step 2: Wording

Open `src/content/copy/en.json`. This is text used in more than one place: the header and
footer, the phone menu, the contact form, the levels and the notes. The footer's sign-off
(«Τα λέμε.» with "talk soon") is here too: `footer.signOff`, its language and its handwritten
line. Its schema, `copy.schema.json`, documents every key.

### Step 3: Styling

**Colours**: `src/styles/palette.css`. A handful of values drive the whole site's colours, and
`global.css` maps them to roles (primary, accent, surface and so on), so components only use
roles. The palette is yours: theme updates leave it alone. When you change a colour, check that
text keeps a contrast of at least 4.5:1 against its background (3:1 for large text), for
example with your browser's developer tools.

**Where the styling lives**: one rule decides where a style goes.

| You want to change                                                         | Look in                                                         |
| :------------------------------------------------------------------------- | :-------------------------------------------------------------- |
| Colours                                                                    | `src/styles/palette.css`, only there                            |
| Fonts, element defaults, text in Markdown, button fills, the focus ring    | `src/styles/global.css`                                         |
| A component's spacing, layout and type sizes                               | Tailwind classes in its `.astro` markup                         |
| A component's special parts (pseudo-elements, states, `:has()`)            | the scoped `<style>` block at the bottom of that component      |
| Movement shared by the whole site: the hero, reveals, transitions, buttons | `src/styles/motion.css`                                         |
| One component's movement                                                   | `src/styles/motion/<component>.css`, imported by that component |
| The contact form's fields                                                  | `src/styles/form.css`                                           |

**Images**: `src/assets/images/` (your portrait for the hero, the photos on the About page and
beside the lessons). Swap every file. The demo photos are AI-generated placeholders (see
"Attribution"). A round photo works best square, with you looking towards the text beside it.

Astro optimizes these images when you build the site: every photo becomes AVIF, with WebP for
browsers without it, in the sizes each section needs. Start from a JPEG of about 1600 pixels on
the long side. The first build after adding photos takes a while, because AVIF is slow to
encode; later builds reuse the result.

**Logo and favicon**: your name in the header is the logo. To show a mark beside it, put an SVG
at `src/assets/brand/logo-mark.svg`. `public/favicon.svg` is the browser tab's icon: an initial
on a square. Change the letter's path and the two colours, or replace it with your own mark.
`public/favicon.ico` and `public/apple-touch-icon.png` are raster versions for older browsers
and phones; make new ones from the SVG (e.g. with
[realfavicongenerator.net](https://realfavicongenerator.net)).

**Fonts**: Commissioner for headings, Piazzolla for text and Mynerve for the handwritten lines,
all self-hosted in `public/fonts/` with Latin and Greek letters. To change the fonts, add your
files to `public/fonts/` and refer to them in `src/styles/global.css`. The hero sizes its
headline from the font's average letter width: after changing the heading font, set
`--hero-headline-char` (0.62 by default, in em) on `:root` in `global.css` so a long headline still fits on one line.

**Icons**: Aitheras uses a few icons from the [Phosphor](https://icon-sets.iconify.design/ph/)
set through Iconify: the plus on a question, the check after sending the form, the arrow to
directions, the phone, and the Google and Facebook marks on reviews. Any Phosphor icon works by
its name, such as `ph:calendar-blank`.

### Step 4: Pages and sections

Every page you edit is a Markdown file in `src/content/pages/`: `home.md`, `services.md` (the
levels page), `blog.md` (the notes page), `about.md` and `contact.md`. The front matter (the part
between the `---` lines) is a list of `sections`, top to bottom. Reorder, remove or repeat them
freely, and build a new page by adding a file: `src/content/pages/prices.md` becomes `/prices/`.

Every section takes these optional fields: `id` (an anchor, so a link can point at it),
`headingLevel`, and `background`: `default`, `surface`, `deep`, or `primary` for a band in the
primary colour, in which the colours turn around. You rarely need `headingLevel`: the first
section with a heading gets the page's `h1` and the rest get `h2`, so the outline is right in any
order.

| Section         | What it shows                                                                                                   |
| :-------------- | :-------------------------------------------------------------------------------------------------------------- |
| `hero-headline` | One headline on one line, as large as it fits, a line in handwriting under it, text, a button and a round photo |
| `story`         | Your story beside a photo, or a large heading and a few paragraphs on their own, with an optional signature     |
| `photo-list`    | A round photo and a heading beside a list of short points, each with a lead                                     |
| `conversation`  | A few lines of a lesson or session, with speakers and a translation under each line                             |
| `highlights`    | A heading and a list, each item with a label and a link, such as your levels                                    |
| `promises`      | Two to four short promises, or what someone can do at the end                                                   |
| `invitation`    | A large heading with a handwritten line, a few words, a button and an optional timeline                         |
| `faq`           | Questions that open to show their answer, also given to search engines                                          |
| `reviews`       | The average rating, the three newest reviews as cards, and a button to leave a review                           |
| `posts`         | The newest notes as a list, with links to each topic                                                            |
| `enquiry`       | The contact form on a card, optionally beside a box with the phone, email, town and hours                       |

Every field is explained by a comment in the demo pages. A misspelled or unknown field fails the
build, naming the page, the section's position (`sections.0` is the first) and the field.

**Another language.** Headings take `headingLang` (such as `el` for Greek) and a `handwriting`
line for the translation; a conversation takes `lang`. In Markdown, mark words with
`<span lang="el">…</span>`. Screen readers then read them in the right voice.

A button or link in a section points at one of three things: `page: about` (a page by its file
name), `site:` (from `site.json`: `reserve` for the booking link, `email` or `phone` to write or
call) or `href:` (any path or URL). The first two follow a page when its URL changes, and a
missing page fails the build. A link to another site opens in a new tab.

The contact form can open with a topic chosen: link to `/contact/?topic=feeling-confident#enquiry`,
using a topic from `enquiryForm.topicOptions` in the copy file, in lower case with dashes for
spaces. A booking button (`site: reserve`) on a level's page does this for its own level.

To add a section type of your own, see `src/custom/sections.ts`.

The 404 and the two thank-you pages (`not-found.md`, `thank-you.md`, `thank-you-error.md`) have
a title, body text and an optional button back to the homepage. They are kept out of search
results with `noindex: true`, which any page can set.

The legal pages are Markdown files in `src/content/legal/`: privacy, disclaimer and
accessibility. Each file becomes a page and a link in the footer, in the order of its `order`
field. All three are placeholders and say so in a box at the top: have the real texts reviewed,
then delete the `disclaimer` line to remove the box.

### Step 5: Levels

Each level is a Markdown file in `src/content/services/`. `_template.md` explains every field:
the title, a short `label` set large ("A2"), the order, a line for search results and a sentence
or two for the header. The levels page, the highlights' links and the form's topics read from
these files. If you offer services rather than levels, leave out `label`: the title is then the
headline.

**A level's page has a fixed frame and its own sections.** The frame is the header (a link back
to all levels, the label large, the title in handwriting, the sentence and a booking button)
and, at the foot, links to the level below and above. Between them come the file's `sections`,
in its own order, from the same list as the pages. `_template.md` starts with what you work on,
what a lesson sounds like, what someone can do at the end, and an invitation.

Add a new level's title to `enquiryForm.topicOptions` in the copy file too, so its booking button
preselects it in the form. To change the URL from `/levels/`, set `paths.services` in
`src/config/route.ts`.

### Step 6: Notes

Each note is a Markdown file in `src/content/blog/`, at `/notes/<file name>/`. `_template.md`
explains every field: the title (a word, a saying, a question), its language, its meaning in
handwriting, a description, the date and topics. The text below the front matter is the note.
The notes page lists them all, newest first, with a link to each topic; each topic has a page
of its own. A note dated in the future stays off the site until a build on or after that date.
To change the URL from `/notes/`, set `paths.blog` in `src/config/route.ts`.

### Step 7: Reviews

Reviews are Markdown files in `src/content/reviews/`, with a `_template.md` that explains every
field: copy it, rename the copy, and drop the leading underscore. A file with a leading
underscore stays out of the site and survives `npm run reset-demo`.

The three newest show, as equal cards. Set `rating.url` in `site.json` to your Google Business
Profile, and the average rating links there. Set `rating.reviewUrl` to the link where students
or clients write a review, and a "Leave a review" button shows under the cards (its label is
`reviewLabel` in the section). A review's `source`, such as "Google", shows at the bottom of its
card with that site's mark.

### Step 8: Connecting the contact form

The contact form (`src/components/elements/EnquiryForm.astro`, its wording and topics under
`enquiryForm` in the copy file) posts to whichever service `formConfig.provider` in
`src/config/form.ts` is set to. It works with plain HTML if JavaScript is off, and a small
script takes over when JavaScript is available: on success the form makes way for a thank-you
panel; on an error it stays, with everything typed in it, and a message says to call instead.

In the demo no provider is set, so the Send button stays disabled: the form sends nothing until
you choose one.

| Provider     | Setup                                                                                                                                                                                                                          | Needs a backend? |
| :----------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------- |
| `none`       | Default. The submit button **stays disabled** until you choose a provider, and a warning on the dev server says so: safely offline until then.                                                                                 | No               |
| `formspree`  | Create a form at [formspree.io](https://formspree.io), set `formConfig.formspreeId` to its ID.                                                                                                                                 | No               |
| `formsubmit` | Free and account-free: sends to your site `email` via [formsubmit.co](https://formsubmit.co). The first submission triggers a confirmation email to that address; click the link in it before submissions arrive in the inbox. | No               |
| `netlify`    | Needs form detection turned on in Netlify's dashboard; see the note below. Runs on Netlify itself, so test it on a deploy preview rather than with `npm run dev`.                                                              | No               |
| `custom`     | Set `formConfig.customEndpoint` to your own URL. The form sends multipart form data. Any 2xx response means success; anything else, including a network error, means failure.                                                  | Yes (yours)      |
| `resend`     | Needs an API key and a hosting adapter. See the numbered steps below.                                                                                                                                                          | Yes              |

**Setting up Resend:**

1. Set `formConfig.provider` to `"resend"` in `src/config/form.ts`.
2. Create an account (or log in) at [resend.com](https://resend.com).
3. Create an API key and store it as `RESEND_API_KEY` in your `.env` file (see `.env.example`).
   `RESEND_FROM_EMAIL` is optional.
4. Copy `src/lib/resend-contact-endpoint.example.ts` to `src/pages/api/contact.ts`.
5. Add a hosting adapter for wherever you deploy: `npx astro add <netlify|vercel|cloudflare>`.
   This installs the adapter and adds it to `astro.config.mjs` in one step.

**Setting up Netlify Forms:** form detection is off by default on Netlify. Turn it on in your
site's dashboard, under the Forms settings, then deploy again so Netlify finds the form. By
default, submissions only show up in the Netlify dashboard; add a form notification there to
have them emailed to you.

Where the submissions go: FormSubmit and Resend send them to the `email` in
`src/content/settings/site.json`, Formspree to the address on your Formspree account, Netlify to
the form notifications you add in its dashboard, and `custom` wherever your endpoint sends them.

**When do the thank-you pages appear?** `/thank-you/` and `/thank-you-error/` are the plain-HTML
fallback, used only when a visitor has JavaScript off. With JavaScript on, the thank-you panel
or the error message appears in place, and neither page is visited.

Unsure which provider to pick? Start with Formspree or FormSubmit: the table above is all the
setup they need, and the site stays fully static.

## Deployment

The static build deploys to any of these as it is; only Resend (above) needs an adapter.

| Host           | Setup                                                                                                                                                                                                                                                                                                                                                                                              |
| :------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Static**     | Run `npm run build` and upload the contents of the `dist/` folder to your web host.                                                                                                                                                                                                                                                                                                                |
| **Netlify**    | `netlify.toml` in the project root sets the build command and publish folder: connect the repository and deploy.                                                                                                                                                                                                                                                                                   |
| **Vercel**     | Vercel detects Astro by itself. Connect the repository and deploy. `vercel.json` in the project root sets the same security and cache headers as `public/_headers`; keep the two files alike.                                                                                                                                                                                                      |
| **Cloudflare** | Connect the repository in the dashboard (Workers & Pages, Create application, Import a repository). `wrangler.jsonc` in the project root tells Cloudflare to serve the built `dist/` folder and the site's own 404 page; keep it when deploying there. When the overview says "No URLs enabled", turn on the `workers.dev` address under Settings, Domains & Routes, or add your own domain there. |

If the build stops on the host with a message about the Node.js version, set the environment
variable `NODE_VERSION` to `24` in the host's settings and build again. Aitheras needs Node.js
22.23.4 or newer, and some hosts start older sites on an older version.

If you enable the **Resend** provider, run `npx astro add <netlify|vercel|cloudflare>` for your
host: it installs the matching adapter and wires it into `astro.config.mjs`. For Cloudflare, it
also adds the server entry point to `wrangler.jsonc`.

## Good to know

### The phone menu

On narrow screens the menu button opens a sheet with the pages, and Call and booking buttons at
the bottom.

### Motion

The hero comes in when a page loads: the headline rises, the handwriting is written, and the
round photo fades in. Further down, section headings come in word by word, lists and cards rise
into place one after another, buttons fill from left to right on hover, and pages cross-fade
into each other in browsers that support it. Every effect ends in the state the page shows at
rest, and if the reveal script fails, everything simply shows.

`level` in `src/config/motion.ts` decides how much of that ships:

| Level    | What ships                                                                        |
| :------- | :-------------------------------------------------------------------------------- |
| `"full"` | Everything (the default). A few effects need a small script to start them.        |
| `"css"`  | The pure CSS effects; the rest show their end state. The motion scripts stay out. |
| `"none"` | A still site: the motion CSS and scripts stay out entirely.                       |

Visitors who ask their system for reduced motion see the end states at every level.

### The notice bar

For news too small for a page, such as a holiday break or a full schedule, set `notice` in
`site.json`: one short sentence, an optional link, and an optional `until` date. The notice shows
above the header on every page. After its `until` date it hides itself in the visitor's browser,
so it stays current between builds; the next build leaves it out altogether.

### After updating the theme or changing a schema

Astro keeps the content it has read in `.astro` and `node_modules/.astro`, and only reads a file
again when the file itself changes. After you update the theme, or change a field in
`src/content.config.ts` or a section schema, stop the dev server and delete both folders.
Otherwise a page can fail with an error such as "Cannot read properties of undefined".

### Sitemap and robots.txt

Both are made every time you build the site. The sitemap lists every page except those with
`noindex: true`.

`aiCrawlers` in `src/config/seo.ts` decides what goes in `robots.txt`. `"block"`, the default,
asks GPTBot, Google-Extended and ClaudeBot to stay out. `"allow"` welcomes them like any other
crawler. Either way it is a request, which well-behaved crawlers follow.

### Analytics and cookies

The site ships without analytics, so it works without a cookie banner. If you want traffic
stats, pick a cookieless provider and paste its script tag into the `<head>` of
`src/layouts/Layout.astro`:

| Provider                 | Script tag                                                                                                                   |
| :----------------------- | :--------------------------------------------------------------------------------------------------------------------------- |
| Plausible                | `<script defer data-domain="yourdomain.com" src="https://plausible.io/js/script.js"></script>`                               |
| Fathom                   | `<script src="https://cdn.usefathom.com/script.js" data-site="YOUR_SITE_ID" defer></script>`                                 |
| Cloudflare Web Analytics | `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "YOUR_TOKEN"}'></script>` |

## Demo content

Eleni, her students, reviews and prices are fictional. Astoria and the other places are real,
used as the setting; any resemblance to a real tutor is unintended.

The exam details on the level pages (the Certificate of Attainment in Greek, the naturalisation
exam) describe them in general terms, as an example of a finished site. Exam rules change:
replace the texts with your own before publishing. The disclaimer page says the same in its
placeholder box.

## Attribution

Aitheras' own license terms are in `LICENSE.txt`. The third-party assets below keep their own
licenses, listed here for reference.

### Fonts

All self-hosted under the SIL Open Font License 1.1, free to use, modify and embed in a
commercial site. The license texts are in `public/fonts/`.

- **Commissioner** by Kostas Bartsokas:
  [fonts.google.com/specimen/Commissioner](https://fonts.google.com/specimen/Commissioner)
- **Piazzolla** by Huerta Tipográfica:
  [fonts.google.com/specimen/Piazzolla](https://fonts.google.com/specimen/Piazzolla)
- **Mynerve:** [fonts.google.com/specimen/Mynerve](https://fonts.google.com/specimen/Mynerve)

### Images

The demo photos (everything in `src/assets/images/`, and `public/og-image.jpg`) were generated
with Canva's AI image tools. They are placeholders: replace them with your own photos before
launch. You may use and alter them in the sites you build; you may not sell or share them on
their own, as stock images or standalone assets. See section 5 of `LICENSE.txt`.

The favicon (`favicon.svg`, with `favicon.ico` and `apple-touch-icon.png` made from it) is the
letter Epsilon from Commissioner (SIL Open Font License), drawn as a path.

### Icons

Icons come from the [Phosphor](https://phosphoricons.com) set via
[Iconify](https://iconify.design) (`astro-icon` and `@iconify-json/ph`), MIT licensed,
free to use without attribution. Only the icons the site uses are inlined when it is built.
