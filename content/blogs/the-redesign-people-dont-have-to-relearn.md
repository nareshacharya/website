---
title: "The redesign people don't have to relearn"
summary: "In the first two weeks of December, Mastodon, ChatGPT, Pesa and Discord all shipped redesigned or rebuilt apps, each in a different way. A design and product leader's fair look at what makes a new version feel like an upgrade, and how to change an app without making people relearn their day."
author: Naresh Pentapati
date: 2026-12-14
topics:
  - "Product building"
  - "UX"
  - "Design"
  - "Leadership"
draft: false
sources:
  - https://techcrunch.com/2026/12/02/mastodon-redesigns-its-app-putting-custom-feeds-in-the-spotlight/
  - https://www.androidauthority.com/chatgpt-mobile-redesign-user-complaints-3743460/
  - https://www.pesa.co/blog/pesa-unveils-redesigned-app-new-website-and-new-products
  - https://support.discord.com/hc/en-us/articles/45653406599575-How-to-Try-Discord-Phoenix-with-Nitro-Early-Access
  - https://arstechnica.com/gadgets/2026/12/discord-is-ditching-electron-for-a-new-rust-based-client/
---

Most of us know this moment. You are standing in a queue, or about to walk into a meeting, and you open an app you use every day to do one small thing. The app has updated overnight. It looks cleaner and calmer. But the button your thumb always goes to is no longer there, and for a few seconds you are hunting through menus for something that used to take one tap.

Nothing is broken. The new version may well be better. It simply asked you to relearn something at a moment when you had no time to learn anything.

It is a bit like coming home after a renovation and finding the light switches moved. The house is nicer. You still reach for the old spot in the dark for weeks.

The first two weeks of December gave us four very different app redesigns to learn from, and together they make a useful case study in how to change a product people already rely on.

![The redesign people don't have to relearn](/images/blog/the-redesign-people-dont-have-to-relearn.png)

## Four redesigns, four approaches

Mastodon [released its 5.0 design update](https://techcrunch.com/2026/12/02/mastodon-redesigns-its-app-putting-custom-feeds-in-the-spotlight/) on 2 December. Instead of inventing a new concept, it took something users already had, lists, made it simpler, renamed it "custom feeds" and pinned it to the sidebar. It also renamed a privacy setting from "quiet public" to the more literal "Hide from Search Results." It is a small change that adds real clarity, because the label now says what the setting does.

OpenAI has been rolling out a [redesigned ChatGPT mobile app](https://www.androidauthority.com/chatgpt-mobile-redesign-user-complaints-3743460/) since November. Android Authority reports that some users like the cleaner interface, while others miss the dedicated New chat button, which moved into the three-dot menu. An option to go back to the classic interface was offered at first and later removed. What I appreciated is how openly the team responded: a product lead shared alternative ways to start a chat, asked whether they felt natural, and hinted the shortcut may return.

Pesa, a cross-border money app, [launched a fully redesigned app](https://www.pesa.co/blog/pesa-unveils-redesigned-app-new-website-and-new-products) on 7 December to bring cards, eSIM, calling and savings alongside its original money transfer service. Two lines in the announcement stood out to me: sending money now takes fewer steps, and customers' account details, balances, recipients and history carry over when they update.

Discord [began early access for Phoenix](https://support.discord.com/hc/en-us/articles/45653406599575-How-to-Try-Discord-Phoenix-with-Nitro-Early-Access) on 10 December, an app rebuilt from the ground up in Rust. Discord describes it as "the same Discord you already use," but faster to open and lighter on memory. People switch it on in settings, can switch back any time, and their servers, messages and settings carry over. [Ars Technica notes](https://arstechnica.com/gadgets/2026/12/discord-is-ditching-electron-for-a-new-rust-based-client/) that a small share of other users will also get it through Discord's usual A/B testing before a wider release.

![Four redesigns in two weeks](/images/blog/four-app-redesigns-december-2026.png)

## What these launches teach

Read side by side, the four launches show three different kinds of change.

The first is a change people can see but do not have to relearn. Mastodon's update builds on a habit users already have and makes it easier to find. Pesa's redesign is large, yet it protects the thing customers care about most, their money, recipients and history, and makes the core task shorter.

The second is a change people cannot see at all. Discord rebuilt the engine and kept the familiar room. The test there is mostly speed and stability, so letting people opt in, report bugs and switch back is a sensible way to find problems before everyone meets them.

The third is a change to a frequent action. This is where even a well-intended simplification feels large. Starting a new conversation is probably the most repeated action in a chat app. Moving it by one level is a tiny change on a design file and a big change in the hand. I do not read this as a misstep so much as a reminder for every product team, including the ones I have led: the cost of a change scales with how often people perform the action, not with how many pixels moved.

## A fair comparison

There are two broad ways to ship a redesign, and both have a place.

Switching everyone at once gives a product one clear direction, one version to support, and one story to tell. For a visual refresh, a small layout tidy-up or an urgent fix, it is often the right call. Its weakness is that everyone relearns on the same day, whether they are ready or not.

A gradual, reversible rollout lets real users test the change before it becomes the only option, and trust stays intact because people can step back. Its costs are real too: two versions to maintain, more support complexity, and a risk that the old version lingers for years because nobody sets an end date.

![Switch everyone at once vs gradual and reversible](/images/blog/big-switch-vs-gradual-rollout.png)

Neither approach wins outright. In my experience, the deciding factor is what you are changing. Rebuilds, navigation changes and moved actions benefit from a gradual path. Cosmetic changes rarely need one.

## The leadership side of a redesign

Over twenty years of designing products and leading design and product teams, I have seen that redesigns rarely go wrong in the visual layer. They go wrong in the inventory nobody wrote down: the shortcuts, the gestures, the colours people use to find things at a glance. The Android Authority piece mentions users who relied on coloured Project icons to tell them apart. That is exactly the kind of quiet habit that never shows up in a usage dashboard until it is gone.

So before any significant redesign, I ask teams for a simple habit inventory. List the five actions people perform most often, and the small cues they use to perform them. Then treat each one as a promise: it either stays where it is, or it moves with a clear reason, a visible hint, and a way to recover.

AI-assisted design tools make this more important, not less. It is now very easy to generate a cleaner screen in an afternoon. The hard part is still knowing what people's hands already know.

## A checklist before you ship a redesign

- What are the five most frequent actions, and is each one still one step away?
- Which small cues, such as colours, icons or positions, do people use to find things?
- Does every piece of user data, history and personal setting carry over?
- Can people try the new version first and switch back, at least for large changes?
- Is there an easy way to report what feels harder, and a team watching those reports?
- If an old option is retired, is there a clear date and a message explaining why?

## My take

I like what this month's launches show. Teams are investing in speed, clarity and new capabilities, and several are being open about early feedback. The redesigns that will feel best a year from now are the ones where people noticed the improvements and barely noticed the move.

A good redesign is an upgrade to the room, not a new floor plan to memorise.

What is the one button in an app you use daily that you would never want a redesign to move?
