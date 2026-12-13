---
# Meta data. metaTitle is optional, leave it out to use the title below
# instead. metaDescription is optional too.
metaTitle: "Notes on Greek words, sayings and grammar"
metaDescription: "Short notes by Eleni Aitheras on Greek words, sayings and the grammar that trips everyone up."

# The page title, used in the browser tab and search results. This page lives
# at the path set in src/config/route.ts (paths.blog). The notes themselves
# are files in src/content/blog, each with its own page.
title: "Notes"

sections:
  # One headline as large as it fits, a line in your handwriting under it, then the text.
  - type: hero-headline
    heading: "Σημειώσεις"
    headingLang: el
    handwriting: "notes from my notebook"
    text: "The words my students ask about, the sayings they hear at the table, and the mistakes I hear every week. Short enough to read with your coffee."
    size: compact

  # Every note, newest first, with a link to each topic above them. limit: a number to show
  # only the newest few, such as on the homepage.
  - type: posts
    heading: "The latest notes"
    filters: true
    background: surface

  - type: invitation
    heading: "Ας γνωριστούμε."
    headingLang: el
    handwriting: "let's get to know each other"
    text: "Fifteen minutes on Zoom, free, and nothing to prepare. Bring the word you always get wrong."
    inset: true
    actions:
      - label: "Plan a first conversation"
        site: reserve
---
