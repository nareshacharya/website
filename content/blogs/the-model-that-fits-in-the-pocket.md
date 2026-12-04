---
title: "The model that fits in the pocket"
summary: "In November, India's AI mission released home-grown foundation models in sizes built for data centres, office servers and phones that work offline. A design and product leader's view of what right-sized AI means for the products we build."
author: Naresh Pentapati
date: 2026-12-04
topics:
  - "Product building"
  - "Design"
  - "AI"
  - "India"
  - "Consulting"
draft: false
sources:
  - https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2332315&lang=1&reg=1
  - https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2341725&lang=1&reg=1
  - https://www.livemint.com/technology/meity-unveils-indigenous-ai-models-eka-1-dh-r-2b-and-5b-under-indiaai-mission-11793720433461.html
---

Picture a product team demoing a new AI assistant for field staff. In the conference room it is lovely. A question typed in Telugu comes back with a clear answer in two seconds, the stakeholders nod, and the pilot gets a green light. A month later the first field visit report arrives. The officer was standing in a village with one bar of signal. She typed her question, watched a spinner for forty seconds, and went back to her printed handbook. The assistant was not wrong. It simply never answered.

I have seen versions of this story many times. We test on office Wi-Fi and fast laptops, then ship to people whose day looks nothing like ours. For most of the last few years, AI made that gap wider, because the most capable models lived far away in large data centres and every answer needed a round trip.

![The model that fits in the pocket](/images/blog/the-model-that-fits-in-the-pocket.png)

## What launched in November

Two announcements from the IndiaAI Mission in the past month caught my attention, less for any single benchmark and more for the range of sizes.

On 3 November, the Ministry of Electronics and Information Technology [released three indigenous foundation models](https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2332315&lang=1&reg=1). EKA-1 from Soket has 26.3 billion parameters, was trained on about 7.5 trillion tokens, and spans all 22 scheduled Indian languages along with English, with a focus on maths, code, reasoning and agentic use. Dhīr 2B and Dhīr 5B from ZenteiQ are open-source assistants for English and 10 Indian languages, meant for secure, on-premise and offline-capable use in low-connectivity or sensitive settings. ZenteiQ's CEO described on-device deployment on mobile phones "without dependence on cloud connectivity". [Mint's report](https://www.livemint.com/technology/meity-unveils-indigenous-ai-models-eka-1-dh-r-2b-and-5b-under-indiaai-mission-11793720433461.html) adds that the Dhīr models can run on tested mobile hardware without an internet connection, that the weights are released under the Apache 2.0 licence through AIKosh, and that the MeitY Secretary highlighted air-gapped deployment as a way to help enterprise AI take off.

On 26 November came [Chariot-1](https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2341725&lang=1&reg=1), pre-trained from scratch in India. Its language model is an 11-billion-parameter mixture of experts with 4 billion parameters active per token, offered in three sizes of 10.7 billion, 1.7 billion and 745 million parameters. A technique the team calls Nested Training produces all three sizes from one training run and one set of weights, so the same model family can be deployed across data centres, laptops, smartphones and edge devices. Another piece, IndicShift, gives Indian scripts a shared alphabet and is reported to use up to 2.5 times fewer tokens on Indian text than OpenAI's GPT tokeniser.

![One month, many sizes](/images/blog/one-month-many-sizes.png)

The IndiaAI COO put the spread well, describing progress "ranging from lightweight solutions optimized for everyday devices to robust powerhouses engineered for complex enterprise applications." That range is the part product teams should take note of.

## Cloud-first and right-sized, compared fairly

I do not see this as small models beating big ones. The large cloud models most of us use every day are excellent at broad knowledge, long reasoning and tasks that need a lot of context, and they can be improved centrally without anyone updating a phone. For research, drafting and complex analysis I would still reach for them first.

Their weakness is that they assume a steady connection, and the cost grows with every call. A right-sized local model flips both. It keeps working when the signal drops, and the data can stay on the phone or inside the office. In exchange, it knows less, it can be confidently wrong outside its lane, and any improvement has to reach every device that runs it.

![Cloud-first vs right-sized, a fair comparison](/images/blog/cloud-first-vs-right-sized.png)

Neither column is the winner. The useful question for a product team is which job belongs where.

## What this changes for product and design teams

After more than twenty years in UX and product, and the last few years designing AI-enabled experiences, my view is that model size is becoming a product decision rather than only an engineering one. Here is how I would handle it.

**Start with where the user is standing.** Before choosing a model, map the real conditions: signal strength, device age, battery, shared phones, and how sensitive the information is. A loan officer reviewing documents in a branch and a farmer asking about crop prices in a field need different answers to the "where does the model run" question.

**Route the task, not the whole product.** Many good products will mix both. A small model on the phone can handle form help, quick lookups and reading a reply aloud, while harder questions go to a larger model when a connection is available. The design work is in making that switch feel calm, for example by saying "I'll check this properly once you're online" instead of failing silently.

**Design for the limits of the small model.** A local assistant should be clear about what it can and cannot do. Show when an answer comes from a saved document, offer an easy way to reach a person, and avoid wording that sounds more certain than the model is.

**Treat privacy as a feature people can see.** "This stays on your phone" is a promise users understand. If the architecture keeps data local, say so plainly in the interface, and make sure it remains true when the product evolves.

**Plan how updates travel.** A cloud model improves for everyone overnight. A model on a million phones improves only when those phones download an update. Product roadmaps need a line item for that, including what happens to users who stay on an older version.

For consulting teams advising organisations on AI, this adds a useful question to every engagement: does this use case need the largest model, or does it need the model that is available every single time?

## A short checklist for your next AI feature

- We tested the experience on a weak connection and an older phone, not only in the office.
- We know which tasks must work offline and which can wait for a connection.
- The interface says clearly when it is working locally and when it is checking online.
- Sensitive data has a stated home, on the device, on premises or in the cloud.
- There is a plan for shipping model updates and supporting older versions.

## My take

For India, this matters beyond any one launch. A country with many languages, uneven connectivity and a huge range of devices gains real resilience when useful AI can run on a phone, on an office server or in a data centre, built and tuned at home. It means a health worker, a shop owner or a district office does not lose the tool the moment the network does.

The teams behind these models have done the hard research. The rest of us can do our part by designing products that use the right size for the right moment. The best AI feature is often not the smartest one in the demo. It is the one that answers when the user needs it.

Where in your product would an answer that works offline matter more than a slightly smarter one?
