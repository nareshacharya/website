---
title: "Keep the layers"
summary: "Canva, Figma and Adobe have all shipped new AI design features in the past few weeks, and they share one quiet idea: the output should stay editable. A design and product leader's fair look at flat versus layered AI output, and what it changes for teams who review, hand off and ship design work."
author: Naresh Pentapati
date: 2026-12-09
topics:
  - "Design"
  - "AI"
  - "Product building"
  - "UX"
  - "Leadership"
draft: false
sources:
  - https://www.canva.com/newsroom/news/cora-ai-creative-partner/
  - https://www.theverge.com/tech/1052003/canva-cora-ai-agent-launch
  - https://www.canva.com/newsroom/news/canva-craft-image-references/
  - https://www.figma.com/release-notes/
  - https://help.figma.com/hc/en-us/articles/45488977986455-Figma-Design-in-ChatGPT
  - https://community.adobe.com/announcements-532/now-in-beta-agentic-collaboration-in-premiere-between-premiere-and-after-effects-ai-assistants-1659191
  - https://community.adobe.com/announcements-670/meet-ai-assistant-beta-in-indesign-22-0-edit-layouts-and-run-multi-step-workflows-just-by-asking-1647709
  - https://community.adobe.com/announcements-670/introducing-check-document-in-indesign-catch-accessibility-and-copy-issues-before-you-export-1647626
---

Most designers have a story about the flat file. A poster is going to print in the morning, the client wants one word changed, and the only version anyone can find is a single flattened JPG. The headline is no longer text. It is pixels, and the fastest fix is to rebuild the whole thing from scratch.

For a good part of the last two years, a lot of AI design output arrived in that same form. A beautiful image, produced in seconds, that was hard to change by even one word. It was impressive in a demo and much less helpful the morning after.

The newest wave of launches suggests the industry has heard this. Look past the headlines and they agree on one quiet idea: keep the layers.

![Keep the layers](/images/blog/keep-the-layers.png)

## Five launches, one shared idea

Canva [introduced Cora](https://www.canva.com/newsroom/news/cora-ai-creative-partner/) on 8 December, a single agent that can take on whole projects, from a campaign to a week of social posts. Canva says it understands the Canva Design Format natively, so "everything Cora creates is fully editable, collaborative, and ready to make your own." [The Verge notes](https://www.theverge.com/tech/1052003/canva-cora-ai-agent-launch) that Cora builds designs from individual elements, so colours, fonts and graphics can be adjusted in the editor. Canva's announcement also includes a line I suspect many designers will agree with: "Everyone loves the efficiency of creating with AI, but no one likes receiving AI-generated work."

Canva's [latest Craft update](https://www.canva.com/newsroom/news/canva-craft-image-references/) follows the same thinking for images. Craft breaks each reference into named parts, such as the product, the logo and the background, plans the layout before rendering, and lets Magic Layers turn the result into editable elements.

Figma [put a live Figma canvas inside ChatGPT](https://www.figma.com/release-notes/) on 3 December. Its [help article](https://help.figma.com/hc/en-us/articles/45488977986455-Figma-Design-in-ChatGPT) explains that teammates can work on the shared file together, select an element to give ChatGPT context, or make their own edits, while ChatGPT itself can work with frames, components, variables and auto layout on the canvas.

Adobe's [new beta](https://community.adobe.com/announcements-532/now-in-beta-agentic-collaboration-in-premiere-between-premiere-and-after-effects-ai-assistants-1659191) lets the Premiere AI Assistant ask the After Effects assistant to build motion graphics and bring them into the timeline. Adobe is explicit that these are "true motion graphics based on shape, text, and effects layers, not generated pixels." In InDesign 22.0, the [AI Assistant beta](https://community.adobe.com/announcements-670/meet-ai-assistant-beta-in-indesign-22-0-edit-layouts-and-run-multi-step-workflows-just-by-asking-1647709) edits layouts by prompt "while keeping the parts of your design you want intact," and [Check Document](https://community.adobe.com/announcements-670/introducing-check-document-in-indesign-catch-accessibility-and-copy-issues-before-you-export-1647626) flags missing alt text, missing table summaries and inconsistent terms before export.

![Recent AI design launches: what stays editable](/images/blog/ai-design-launches-what-stays-editable.png)

Different companies, different users, different formats. The shared direction is that AI should work inside the real file rather than hand back a picture of one.

## Flat or layered: a fair comparison

Flat image generation still earns its place. It is fast, it is wonderful for exploring mood and direction, and it works with almost any tool. When a team needs ten visual directions before lunch, a flat image is often exactly right.

Its weakness shows up once the work becomes real. Changing one word can mean regenerating or retouching. Each version can drift a little from the brand. A developer or printer receives a picture of the idea rather than something they can build from. Text locked inside pixels is also harder for screen readers to access.

Layered, native output is stronger for work that lives on. You click the text and type. Brand styles, components and real text carry through, and checks such as alt text can actually run. It has trade-offs worth naming calmly too. The work stays tied to one tool's format, several of these features are still in beta, some actions spend AI credits, and the details of plans and availability vary. Canva itself seems aware of the look-alike risk, which is why Cora surfaces creator-made templates as you type rather than starting from a blank prompt.

![Flat output vs layered output](/images/blog/flat-vs-layered-output.png)

Neither column wins outright. The useful question is what happens after the first draft, and who has to live with the file.

## What this means for design and product teams

Across two decades of designing products and leading design teams, I have seen the same pattern many times. Teams rarely struggle with the first version. They struggle with the twentieth revision, the regional variant, the accessibility fix and the late copy change. That is why I think editability is the most underrated feature in AI design right now. Here is how I would put it to work.

**Review the structure, not just the picture.** When AI produces a draft, open the layers. Are headings real text? Are components from the design system or lookalikes? A screen that looks right but is built wrong becomes rework later.

**Treat your system as the input.** Brand kits, tokens, components and naming are no longer just for consistency. They are what these assistants read. A tidy, well-named file gives AI something good to work with.

**Run the one-word test.** Before adopting any AI design tool, ask someone to change a single word, a price or a colour in the output. How long it takes says more than any demo reel.

**Keep accessibility in the loop.** Editable output makes checks possible, but someone still has to read the suggested alt text and decide if it describes the image well.

**Plan for portability.** Native formats are a strength inside one tool. Teams that work across several should know how work moves between them before it becomes urgent.

For design leaders, this is also a standards conversation. Saying "editable by default" in a team's working agreement sounds small, yet it changes what gets accepted in review and protects everyone's time downstream.

## A short checklist before you adopt

- Can we change one word, price or colour in under a minute?
- Do the outputs use our real components, styles and brand kit?
- Is text real text, and can our accessibility checks run on it?
- Can we export or hand off the work in a format our developers and partners use?
- Do we understand which actions use credits and which features are still in beta?

## My take

I find this direction encouraging. The first wave of generative design showed what was possible. This wave is about making that possibility useful in everyday work, where things change, people collaborate and files have long lives.

The teams behind these tools are clearly listening to how designers actually work. Our part is to raise the bar in review: judge AI output by how well it holds up through the next ten changes, not only by how good it looks at first glance.

When an AI tool hands your team a draft, what is the first thing you check?
