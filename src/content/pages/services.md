---
# Meta data. metaTitle is optional, leave it out to use the title below
# instead. metaDescription is optional too, leave it out to use
# siteConfig.description instead.
metaTitle: "Greek lessons for every level"
metaDescription: "Greek lessons from A1 to C1, on Zoom and in Astoria, Queens: from your first word to the citizenship exam and beyond."

# The page title, used in the browser tab and search results. This page lives
# at the path set in src/config/route.ts (paths.services).
title: "Levels"

# The page, top to bottom. Each entry is one section; reorder, remove or
# repeat them freely. The levels themselves are files in
# src/content/services, each with its own page.
sections:
  # One headline as large as it fits, a line in your handwriting under it, then the text and a
  # button. compact: half the height, without a photo here.
  - type: hero-headline
    heading: "Πού βρίσκεσαι;"
    headingLang: el
    handwriting: "where are you now?"
    text: "Not where your last course left you, but where you are when someone talks to you. Find yourself below. If you are not sure, we find out together in the first fifteen minutes."
    size: compact
    actions:
      - label: "Plan a first conversation"
        site: reserve

  # Every level, each linked to its page by its file name in src/content/services.
  - type: highlights
    heading: "You are here if…"
    layout: stacked
    background: surface
    items:
      - label: "A1"
        title: "Starting from zero"
        service: a1-starting-from-zero
        text: "You know a few words from home, or none at all, and the alphabet still looks like maths."
      - label: "A2"
        title: "Holding a conversation"
        service: a2-holding-a-conversation
        text: "You can order a coffee and say who you are, but a conversation stops after the second question."
      - label: "B1"
        title: "Feeling confident"
        service: b1-feeling-confident
        text: "You read well and understand most of it, but you freeze when it is your turn to talk. Or you have a date: an exam or a citizenship file."
      - label: "B2"
        title: "Where language meets life"
        service: b2-where-language-meets-life
        text: "You get by, but you rehearse before every phone call, and the news goes too fast."
      - label: "C1"
        title: "Sounding like yourself"
        service: c1-sounding-like-yourself
        text: "You get by in Greek, but you sound like a textbook, and nobody laughs at your jokes."

  - type: faq
    heading: "Common questions"
    items:
      - question: "Do I need to take a test first?"
        answer: "No. In the first fifteen minutes we talk, and I can hear where you are. That tells me more than a test would."
      - question: "How long does a level take?"
        answer: "With one lesson a week, most people move up a level in four to nine months. Two lessons a week is faster, and homework helps more than you think."
      - question: "Can I skip a level?"
        answer: "Yes, if you are ready for it. Many people read at B1 and speak at A2. Then we start with talking and catch up the rest on the way."
      - question: "Are the lessons in English or in Greek?"
        answer: "At A1 mostly in English, with more Greek every week. From B1 on, we speak Greek, and English only when you are stuck."

  # A closing block: a large heading with a line in your handwriting, a few words and a button.
  - type: invitation
    heading: "Ξεκινάμε;"
    headingLang: el
    handwriting: "shall we start?"
    text: "A first conversation of fifteen minutes on Zoom is free. After that, single lessons or a pack of ten."
    inset: true
    actions:
      - label: "Plan a first conversation"
        site: reserve
---
