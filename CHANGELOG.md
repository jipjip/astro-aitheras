# Changelog

Notable changes to Aitheras. The format follows [Keep a Changelog](https://keepachangelog.com),
and the versions follow [semantic versioning](https://semver.org).

## [1.0.0] - 2026-12-13

The first release. A free Astro theme for solo practitioners: tutors, coaches, therapists and
teachers, people who are the business. The demo is Eleni Aitheras, a fictional Greek tutor in
Astoria, Queens, who teaches on Zoom and at her kitchen table.

### Added

- **Pages from content.** Home, levels, notes, about and contact are Markdown files with a list
  of sections in the front matter: a headline hero, story, photo list, conversation,
  highlights, promises, invitation, FAQ, reviews, the contact form and a list of notes. Reorder,
  remove or repeat them, and a new file is a new page. A misspelled or unknown field fails the
  build and names the file and the field.
- **A headline that always fits.** The hero sets its headline on one line, as large as the
  line allows, sized from its length without a script, with a line in handwriting under it
  and a round photo that hangs into the next section.
- **Levels, or services.** Each is a Markdown file with its own page: the level large, its
  title in handwriting, a booking button that opens the form with that level chosen, then its
  own sections, and links to the level below and above. The levels page lists them all.
- **Notes.** Short posts on a word, a saying or a point of grammar, at `/notes/`: a list with
  topics, a page per topic and per note, and links to the older and newer note. A title can be
  in another language, with its meaning in handwriting.
- **A conversation section** for a few lines of a lesson or a session, each with a translation.
- **One main action on every page:** "Plan a first conversation" leads to the contact page, or
  wherever `actions.reserve` in `site.json` points.
- **A contact form** sent with Formspree, FormSubmit, Netlify, Resend or your own endpoint,
  beside a box with the phone number, email, town and hours. Leave the street empty to show
  only the town.
- **A notice bar** for a holiday or a full schedule, with an optional end date.
- **Structured data** filled from your content: the business type, town, hours, levels,
  reviews, the FAQ and each note as a blog post.
- **Motion that plays where the visitor looks:** the hero comes in on load, section headings
  word by word, lists and cards as they come into view, and pages cross-fade. `level` in
  `src/config/motion.ts` ships all of it, the CSS only or none, and visitors who ask for
  reduced motion see the end states.
- **Accessibility tested against WCAG 2.2 AA:** Greek (or any other language) marked for
  screen readers, headings read whole, one visible focus ring, named lists and landmarks.
- **Build checks:** one `h1` and no skipped heading levels, and the content templates.
  `npm run verify` runs them with the type check, ESLint and Prettier.
- **`npm run reset-demo`** removes the demo levels, notes and reviews, empties the form's
  topics and resets `site.json`. The site still builds and passes every check afterwards.
- **Settings an editor can reach.** Your details in `src/content/settings/site.json` and the
  theme's own labels and messages in `src/content/copy/en.json`, each with a schema that
  explains its keys in the editor. `SITE_URL`, on the host or in `.env`, overrides the site
  address.
- **`AGENTS.md`** for AI coding assistants, with a `CLAUDE.md` that loads it: how the theme is
  built, where things go and which checks to run.
- Commissioner, Piazzolla and Mynerve, self-hosted with Greek and their licences. Images as
  AVIF with WebP, in the sizes each section needs. No cookies and no cookie banner. Security
  and cache headers for Netlify, Cloudflare and Vercel.
