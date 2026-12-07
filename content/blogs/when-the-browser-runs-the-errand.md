---
title: "When the browser runs the errand"
summary: "Agentic browsing is moving out of standalone AI browsers and into the ones people already use, and it reached India on desktop and Android this year. A design and product leader's fair look at what improves, what still needs care, and how teams should design for a web that now has two kinds of visitors."
author: Naresh Pentapati
date: 2026-12-07
topics:
  - "Product building"
  - "UX"
  - "AI"
  - "Design"
  - "Consulting"
draft: false
sources:
  - https://www.androidauthority.com/chrome-auto-browse-expands-to-ai-plus-3743070/
  - https://blog.google/products-and-platforms/products/chrome/gemini-3-auto-browse/
  - https://blog.google/intl/en-in/products/bringing-gemini-in-chrome-with-auto-browse-to-india/
  - https://security.googleblog.com/2025/12/architecting-security-for-agentic.html
  - https://support.microsoft.com/en-us/edge/copilot/browse-with-copilot
  - https://www.digitaltrends.com/computing/chatgpt-atlas-is-shutting-down-and-it-has-some-homework-left-before-you-migrate/
  - https://developer.chrome.com/blog/ai-webmcp-origin-trial
  - https://techcrunch.com/2026/12/03/dews-new-web-browser-is-an-arc-alternative-featuring-ai-agents/
---

Most parents know the school admission form. Ten pages, the same address typed three times, a date picker that refuses to cooperate, and a document upload that times out just before the last step. Google's VP of product Jacob Bank has said he used Chrome's auto browse to fill out a school lottery signup form of more than ten pages for his daughter. [Android Authority shared](https://www.androidauthority.com/chrome-auto-browse-expands-to-ai-plus-3743070/) that example this month, alongside the news that the feature is now open to Google AI Plus subscribers in the US and India.

That small example says a lot about where the web is going. For thirty years, the browser has been a window we look through while we do the work. It is now becoming something we can hand an errand to.

![When the browser runs the errand](/images/blog/when-the-browser-runs-the-errand.png)

## The features moved into the browsers people already use

A year ago, much of the conversation was about new AI browsers. In 2026, the bigger shift has been agentic features moving into the browsers and apps people already have.

Google [introduced auto browse](https://blog.google/products-and-platforms/products/chrome/gemini-3-auto-browse/) in January as a preview for US AI Pro and Ultra subscribers, describing multi-step chores such as scheduling appointments, filling out forms and comparing travel costs. In October it [brought auto browse to India](https://blog.google/intl/en-in/products/bringing-gemini-in-chrome-with-auto-browse-to-india/) on desktop and Android, with examples like booking parking for an event, filling a long form and ordering the week's groceries. The cheaper AI Plus tier followed this month.

Microsoft took a similar path. Its standalone Copilot Mode in Edge was retired in May, with the features built into Edge itself and the agent offered as [Browse with Copilot](https://support.microsoft.com/en-us/edge/copilot/browse-with-copilot), which Microsoft's support page now says has become part of Copilot Cowork. OpenAI [retired its Atlas browser](https://www.digitaltrends.com/computing/chatgpt-atlas-is-shutting-down-and-it-has-some-homework-left-before-you-migrate/) in August and moved its browser-based agent capabilities into ChatGPT and Codex, noting that a browser needs ongoing security maintenance. New independent browsers keep arriving too. [TechCrunch covered Dew](https://techcrunch.com/2026/12/03/dews-new-web-browser-is-an-arc-alternative-featuring-ai-agents/), an Arc-style browser with research agents, launching as Arc itself prepares to shut down.

![Agentic browsing in 2026](/images/blog/agentic-browsing-2026.png)

I read this as a healthy maturing of the category rather than a verdict on any one product. Each of these teams learned something in public, and the lessons are converging.

## You browse or you delegate: a fair comparison

Classic browsing still has real strengths. You see every step, you stay in full control, it works on any site in any language, and it costs nothing. Its weakness is the tedium most of us accept without noticing: long forms, a dozen tabs open to compare prices, and the quiet drop-off when a task takes one step too many.

Agentic browsing is genuinely good at exactly that tedium. Long forms, comparisons across sites and repetitive chores are where it saves time. The vendors are also candid about its limits. Microsoft describes Browse with Copilot as experimental, says it may misinterpret instructions or be affected by malicious hidden instructions on web pages, and advises caution with banking details and government IDs when getting started. Google's Chrome security team [calls indirect prompt injection](https://security.googleblog.com/2025/12/architecting-security-for-agentic.html) "the primary new threat facing all agentic browsers" and describes layered defences, including a separate model that checks each proposed action against the user's goal. Access is narrower as well, with paid tiers, selected countries and, in India, devices set to English for now.

![You browse vs you delegate](/images/blog/browse-vs-delegate.png)

Neither column wins outright. The useful question is which tasks people will happily delegate, and what has to be true for them to trust the result.

## What this means for the teams who design the web

After more than twenty years in UX and product, and the last few years designing AI-enabled experiences, I think the biggest change here is not inside the browser. It is on the sites the browser visits. Every booking flow, checkout and government form now has two kinds of visitors, a person and, sometimes, an agent acting for that person. Here is how I would prepare.

**Make the page say what it means.** Agents read labels, headings and button text the way a screen reader does. A field marked "Full name as on PAN card" works for both visitors, while a field that relies on a grey hint inside the box helps neither. Good accessibility practice turns out to be good agent practice. Google's [WebMCP origin trial](https://developer.chrome.com/blog/ai-webmcp-origin-trial) goes a step further, letting a site declare what its forms and buttons do so an agent does not have to guess, for example whether a field needs a full name or separate first and last names.

**Design the pause, not just the path.** Both Chrome and Edge show the agent's steps as it works and let people take over at any time, and Chrome is designed to pause before purchases, payments and messages. Sites can support that moment. A clear review screen with the amount, the date and what happens next helps a person confirm in seconds, whether they filled the form themselves or watched an agent do it.

**Keep every step undoable where possible.** When people delegate, mistakes will happen on both sides. Easy cancellation, editable bookings and plain confirmation emails turn a wrong click into a small fix instead of a support call.

**Remember who is not in the room yet.** Today the agent mostly reaches paying users with English-language devices. The person filling a form in Telugu on an older phone still depends on a well-designed page. Agents are an addition to inclusive design, not a replacement for it.

**Choose for the long run.** OpenAI's Atlas note made a point every product leader can use: a browser is a long-term maintenance commitment. The same applies to anything a team builds around agents. Favour open, durable patterns over one vendor's current interface.

For consulting teams, this adds a fresh question to digital reviews: could an agent complete your top three customer journeys correctly, and would the customer feel confident about what it did?

## A short checklist for your key journeys

- Every field and button has a clear, visible label that makes sense out of context.
- The final review screen shows amount, date and consequences in plain words.
- Bookings and orders can be changed or cancelled without a phone call.
- The journey still works well for a person on an older phone in their own language.
- We have tested the flow with at least one browser agent and noted where it stumbled.

## My take

I find this shift encouraging. Much of the web's friction was never anyone's intent. It built up one extra field and one extra page at a time. Agents now expose that friction quickly, because they stumble where people quietly gave up.

The teams building these agents have been open about the risks and careful with confirmations, which is the right instinct. Our part as designers and product leaders is to build pages that are clear enough for a person and an agent alike, with a firm, honest pause before anything that matters. If a page is clear enough for an agent to finish correctly, people find it easier too.

Which journey in your product would you trust an agent to complete today, and which one would you want to watch step by step?
