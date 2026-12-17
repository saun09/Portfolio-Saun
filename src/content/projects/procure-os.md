---
title: Procure-OS
summary: A Hinglish voice agent that calls suppliers about live orders, logs their answers and escalates real delays.
story:
  - "If you buy steel or cement for a construction site, a lot of your day goes into ringing suppliers to ask where it is. Procure-OS makes that call for you in Hinglish and asks why an order is late. A delay caused by rain gets logged, while a truck breakdown sends someone an email."
  - "I designed the voice agent’s prompts and built the n8n workflows behind it. Romil Lodaya, Minav Karia, Rahil Kothari and I won first prize with it at the Mumbai edition of the ElevenLabs Worldwide Hackathon in December 2025."
period: Dec 2025
context: ElevenLabs Worldwide Hackathon, Mumbai. Built with Romil Lodaya, Minav Karia and Rahil Kothari
problem: Procurement teams in construction and manufacturing spend a lot of time calling suppliers to ask where an order is. Procure-OS makes that call for them.
role:
  - Designed the prompts for the voice agent.
  - Built the n8n workflows behind it.
  - Presented Procure-OS as a speaker at the first Mumbai n8n Community Meetup, hosted by the Mumbai n8n chapter.
stack:
  - React (Vite)
  - Tailwind CSS
  - ElevenLabs Conversational AI
  - ElevenLabs React SDK
  - n8n
  - Google Sheets
results:
  - 1st Prize at the Mumbai edition of the ElevenLabs Worldwide Hackathon (30+ cities).
  - n8n track prize and Blackbox.ai track prize.
links:
  - label: Live demo
    url: https://procure-os-neon.vercel.app/
featured: true
order: 2
icon: phone-call
accent: lime
thumbnail: ../../assets/projects/procure-os/dashboard.jpg
thumbnailAlt: Procure-OS dashboard
thumbnailPosition: 30% 50%
cover: ../../assets/projects/procure-os/dashboard.jpg
coverAlt: "The Procure-OS dashboard: a queue of suppliers on the left and, on the right, the selected order for Balaji Steel & Cement (TMT bars, cement and river sand) with a Start call button."
gallery:
  - src: ../../assets/projects/procure-os/hackathon-stage.jpg
    alt: The Procure-OS team with the event hosts on stage at the ElevenLabs Worldwide Hackathon in Mumbai, in front of the event screen.
    caption: On stage at the ElevenLabs Worldwide Hackathon, Mumbai.
---

From a React dashboard you pick a supplier, and the order details are sent straight into an ElevenLabs voice agent as session variables, so the agent starts the call already knowing what was ordered. It speaks Hinglish, asks for a delivery date, checks the reason it is given for any delay, and reads back what it is about to log before writing it to a Google Sheet that stands in for the company’s ERP.

Most of the work was in the parts around the voice. An n8n workflow calculates how many days late an order is and routes on the reason given, so a delay caused by rain is logged while something like a truck breakdown triggers an escalation email. The agent prompt also had to cope with orders of one to three items without asking for details it already had.
