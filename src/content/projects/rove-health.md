---
title: Rove Health
summary: Women’s health app with cycle prediction, an AI health assistant and hormone test-strip reading.
story:
  - "I was a full-stack developer intern at Rove Health from December 2025 to October 2026. Rove is a period-tracking app where women can also ask health questions, and I built the AI that answers them. It finds a relevant answer 28% more often than keyword search, and I cut its running costs by 60%."
  - "I also built the part that reads at-home hormone test strips. There are six types of strip, so I wrote one labelling standard to cover them all, then recruited and mentored two engineering interns to do the annotation."
period: Dec 2025 – Oct 2026
context: Full-stack Developer Intern, Rove Health
problem: Rove Health is a menstrual tracking app with cycle prediction and a chatbot where women can ask health questions. It also reads at-home hormone test strips, so a woman can pee on a stick and see her hormone levels.
role:
  - Built the AI behind the health assistant.
  - Built the hormone test-strip reading using grayscale transformation and image-processing techniques.
  - Led dataset creation and annotation for the test strips, setting one labelling standard across six strip types.
  - Recruited and mentored 2 engineering interns to annotate the data.
  - Ran a live pilot with 100+ users and turned feedback into product features.
stack:
  - MCP
  - LLMs
  - Prompt engineering (incl. one-shot)
  - Image processing
  - TODO
results:
  - Health assistant found relevant answers 28% more often than keyword search.
  - Cut the assistant’s running costs by 60%.
  - Live pilot with 100+ users.
  - One labelling standard across six hormone test-strip types.
links: []
featured: true
order: 1
icon: heart-pulse
accent: orange
thumbnail: ../../assets/projects/rove-health/landing.png
thumbnailAlt: Rove Health app
thumbnailPosition: 68% 50%
cover: ../../assets/projects/rove-health/landing.png
coverAlt: "Rove's website: the headline 'Your cycle is more than your period.' beside a phone showing the cycle calendar, a 'Day 8, Follicular' badge and an 'Ask Ro: What should I eat today?' chat prompt."
gallery:
  - src: ../../assets/projects/rove-health/tracker.png
    alt: "The cycle tracker calendar for February 2026. A tooltip on the 24th lists logged body signals, inner weather, exercise and hydration, with a legend for menstrual, follicular, ovulatory and luteal phases and the fertile window."
    caption: The cycle tracker, with logged data shown for each day.
fact: rove-health
---

## Health assistant

I built the assistant with an MCP approach. I wrote 4–5 different prompts, using prompting techniques such as one-shot prompting. A question passes through several models, and the result is then sent to the LLM that writes the final answer.

## Hormone test strips

To read a strip, I used grayscale transformation and other image-processing techniques to estimate hormone levels. I also led dataset creation and annotation, wrote one labelling standard that covers six strip types, and recruited and mentored two engineering interns to do the annotation.

<!-- TODO: add the app's stack (languages, frameworks, models) and a public link if there is one. -->
