---
# Copy this file, rename it (the file name becomes the page's address, e.g.
# "a2-holding-a-conversation.md" builds /levels/a2-holding-a-conversation/), and
# remove the leading underscore. This file itself is never built into the site.
#
# A level has a fixed frame: the header (the label large, the title in
# handwriting under it, the feeling and a booking button), then the text below
# this frontmatter, then the sections listed under sections, in that order. At
# the foot are links to the level before and after it. Any section from the
# pages in src/content/pages works here: add, move or remove them per level.

# The level's title. Also add it to topicOptions under enquiryForm in
# src/content/copy/en.json, so the booking button preselects it in the form.
title: "Holding a conversation"
# Optional. A short label, set large as the headline: the level, e.g. "A2".
# Without one, the title is the headline.
label: "A2"
# The order on the levels page and in the links at the foot, lowest first.
order: 2
# Optional. The level by its usual name, for search engines.
serviceName: "A1 to A2"
# One line for search results.
summary: "One sentence on what this level is about."
# A sentence or two in the header, under the title.
feeling: "Who this level is for, in a sentence or two."
# Optional. A square photo, relative to this file, round beside the header's
# text. To add one, remove the # signs.
# photo:
#   image: "../../assets/images/eleni/your-photo.jpg"
#   alt: "What the photo shows."
sections:
  # What you work on: a line and two to six short points, each with a lead.
  - type: photo-list
    heading: "What we work on"
    text: "One or two sentences on this level."
    background: surface
    items:
      - lead: "First point."
        text: "What it is, in one sentence."
      - lead: "Second point."
        text: "What it is, in one sentence."
  # A few lines of a lesson at this level, each with a translation.
  - type: conversation
    heading: "What that sounds like"
    text: "Where and when this happened."
    lang: el
    inset: true
    lines:
      - speaker: "Eleni"
        text: "Τι έκανες χθες;"
        translation: "What did you do yesterday?"
      - speaker: "A student"
        text: "Πήγα στη θάλασσα."
        translation: "I went to the sea."
  # Two to four things you can do at the end, and how long it usually takes.
  - type: promises
    heading: "What you can do at the end"
    text: "How long it usually takes."
    items:
      - title: "One thing"
        text: "In a sentence."
      - title: "Another thing"
        text: "In a sentence."
  # The closing block. A booking button (site: reserve) preselects this level
  # in the enquiry form.
  - type: invitation
    heading: "Ξεκινάμε;"
    headingLang: el
    handwriting: "shall we start?"
    text: "What the first step is, and what it costs."
    inset: true
    actions:
      - label: "Plan a first conversation"
        site: reserve
---
