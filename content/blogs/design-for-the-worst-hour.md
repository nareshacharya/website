---
title: "Design for the worst hour"
summary: "India is planning a public safety broadband network, upgrading rural fibre to rings and tightening recovery rules for payments. A product leader's look at what resilience asks of the people who design the screens."
author: Naresh Pentapati
date: 2026-11-30
topics:
  - "Resilience"
  - "Product building"
  - "UX"
  - "Consulting"
  - "India"
draft: false
sources:
  - https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2327670&lang=1&reg=3
  - https://criticalcomms.asia/india-bb-ppdr-concept-note/
  - https://dcpw.mha.gov.in/pages/dcpw-roadmap
  - https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2333683&lang=1&reg=1
  - https://www.rbi.org.in/SCRIPTs/BS_ViewMasDirections.aspx?id=13751
---

Picture a district control room on the second night of heavy rain. A field officer at a flooded underpass records a short video and taps send. The upload bar crawls, stops, and starts again. On the big screen in the control room, that location still shows a calm green dot, because the last update that got through was from three hours ago. Nobody in the room is careless. The software simply never told them that green meant "we have not heard anything new".

Most of us design for the normal day. Good network, charged phone, a user who has time to read. The worst hour is when the network is jammed, the power is patchy and every decision is urgent. It is also when people trust our screens the most.

Three pieces of news from the last few weeks made me think about this again, and about what resilience asks of designers, product managers and consultants.

![Design for the worst hour](/images/blog/design-for-the-worst-hour.png)

## What is changing in India

On 23 October, the Ministry of Home Affairs [invited public and stakeholder input](https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2327670&lang=1&reg=3) on the network architecture for a pan India Broadband Public Protection and Disaster Relief (BB-PPDR) network. It is meant to give police, central armed police forces, NDRF, fire, medical and other public safety agencies mission critical push to talk, data and video. As [Critical Comms Asia reported](https://criticalcomms.asia/india-bb-ppdr-concept-note/) on 14 November, the consultation was extended to 20 November. The concept note plans for about three million terminals and ten pilot sites that mix big cities with islands, mountains and remote districts. For resilience it lists drone carried, balloon hung and vehicle mounted base stations along with satellite links, and it sets a target of restoring service within an average of one hour after a catastrophic event. The [DCPW roadmap](https://dcpw.mha.gov.in/pages/dcpw-roadmap), last updated on 16 November, puts the first phase at those ten locations with a target of December 2027.

On 6 November, the Department of Telecommunications and the Government of Telangana [signed an agreement](https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2333683&lang=1&reg=1) for the Amended BharatNet Program in the state, with ₹3,189 crore of central support. One line caught my attention. It includes upgrading 1,946 Phase I gram panchayats from linear to ring topology "to enhance network resilience". In plain terms, a village should not go dark because one cable was cut.

On 5 November, the Reserve Bank of India [consolidated its cyber resilience directions](https://www.rbi.org.in/SCRIPTs/BS_ViewMasDirections.aspx?id=13751) for non bank payment system operators. The directions ask for a continuity plan built around "extreme but plausible" events, a disaster recovery site in a different seismic zone from the primary data centre, recovery drills at least every six months, and reporting of serious incidents such as outages to the RBI within six hours of detection.

These are very different worlds: emergency radio, rural fibre and digital payments. They share one idea. Plan for the bad day before it arrives, and practise it.

## Infrastructure is half the story

Engineers will build the rings, the backup sites and the deployable towers. That work is essential and I have real respect for it. But a resilient network can still sit under a fragile experience. The video in my opening story would eventually upload. The harm came from a screen that did not show how old its information was.

So the question for product teams is simple. When the network is slow, missing or just recovering, what does the person in front of the screen see, and can they still make a safe decision?

## Normal day design and worst hour design, compared fairly

![Normal day design compared with worst hour design](/images/blog/normal-day-vs-worst-hour.png)

Normal day design is not wrong. It gives us fast, rich, uncluttered products, and most people use them on most days. Worst hour design adds weight. It costs more to build and test, and if it is overdone the everyday product starts to feel heavy. The goal is a balance: keep the normal day light, and make sure the product degrades in steps instead of falling off a cliff.

## The degradation ladder

When I review a critical product, I walk it down four steps and ask what each screen does at every step.

![The degradation ladder for critical products](/images/blog/the-degradation-ladder.png)

**Full service.** Everything works. This is where most of our design time already goes.

**Slow network.** Send the smallest useful thing first. A text update and a location can travel when a video cannot. Show progress honestly and let people keep working while it uploads.

**No network.** Let the core task continue on the device. Save drafts, queue actions, and label clearly what has not been sent yet. Show the time of the last update next to every important status, so green never quietly means "unknown".

**Recovery.** When the connection returns, sync in a sensible order, flag conflicts instead of overwriting them, and tell people what changed while they were away.

Payments show that even safety can be a design choice. The RBI directions include a cooling period of at least 12 hours before online payments after a registered mobile number or email is changed. That is deliberate friction. Explained well, it reads as protection. Explained badly, it reads as a broken app. The wording is product work.

## My take as a product and design leader

Some years ago I worked on command dashboards for a very large public gathering in Telangana. The lesson that stayed with me is that the people using these tools are calm professionals under heavy load. They do not need more features in the worst hour. They need fewer, clearer ones, and they need to know how fresh every number is.

For designers, I would add one more state to every critical screen: stale. Design it with the same care as empty, loading and error.

For product managers, I would put recovery time on the roadmap as a user outcome, not only as an infrastructure metric. If the system recovers in an hour but the user needs ten minutes to understand what happened, the experience recovers later than the network.

For consultants, the most useful thing we can offer a client is often a short drill. Switch off the network in a test room, hand someone the app, and watch. Half a day of that teaches more than a long resilience document.

For leaders, practise it. The RBI asks payment operators to run recovery drills at least twice a year. Product teams can borrow that habit for the user journeys that matter most, and treat what they learn as design input.

India is investing seriously in networks that bend instead of break. Our screens should do the same. The worst hour is rare, but it is the hour people remember.

What is one screen in your product that should work in its worst hour, and have you ever tested it that way?
