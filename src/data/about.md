---
# About page copy, rendered by src/pages/about.astro (setup guide Step 6).
# Source: "Draft — v2 (December 2026)" in the planning doc's About Page
# section. Changes: "Jared Aiden Wolf", the bold section labels as ##
# headings, and the [link: …] placeholder made into real links.
source: website-and-blog-planning.md, About Page, Draft v2
---

**TL;DR:** Litigation-support data wrangler turned Rails developer, now teaching AI agents how we do things and aiming at forward deployed engineering. Will catalog anything. Has opinions about dragons.

Somewhere between 25 years of wrangling million-document databases and a possibly unhealthy number of Brandon Sanderson novels, I figured out that what I actually love is understanding how systems work — and building tools that make them easier for other people to use.

I'm Jared Aiden Wolf. I'm a full-stack developer at Swiftkick Web, where I spend most of my time in Ruby on Rails and JavaScript, with Claude Code and Codex built into how I work, including custom skills I've written to teach them how we do things. I'm drawn to the back end — building tools for internal teams, getting the infrastructure right, writing documentation that people actually read. That last part probably makes more sense once you know where I came from.

## It started with baseball cards

In the late 1980s, I had a problem. I had a baseball card collection north of 150,000 cards and absolutely no reliable way to know what any of it was worth. So I did what any reasonable teenager with access to a computer and too much time would do: I taught myself dBase III and built a relational database to catalog the whole thing — every card, every set, prices updated monthly when the new issue of *Beckett Baseball Card Monthly* arrived in the mail. No APIs. No SaaS cataloging tools. Just me, a database schema, and a lot of patience.

When I eventually decided to sell the collection, having all of that data — current pricing, complete inventory, everything in black and white — meant I could negotiate from a position of knowledge rather than guesswork. I got a significantly better price than I would have otherwise. I took the money and built a darkroom in my basement.

I've been doing that same move ever since, more or less. Identify the system. Build the tool. Use it to do the next thing.

That database also got me my first job. I was working through a temp agency, placed on a project monitoring the printing of documents being prepared for a court production — not exactly thrilling work. But I got talking with one of the people there, mentioned the baseball card database and some of my other computer experience, and she moved me over to do database work instead. I was hired permanently not long after. That was the start of 25 years in litigation support.

## The work that shaped how I think

Litigation support sounds like it might be filing paperwork and fetching coffee. It is not.

For most of my career I was building and running data systems in environments where precision wasn't optional — where an error in a production to the courts wasn't a bug to be fixed in the next sprint, it was a problem with real consequences. I worked across a range of platforms: Concordance, Summation, Ringtail, MS Access, SQL Server. I learned to think carefully about data pipelines, about what happens when things go wrong at scale, about the difference between a system that works and a system that holds up under pressure.

The clearest example of that is the work I did on the World Trade Center / 9-11 litigations. Over the course of that engagement I oversaw the complete data processing pipeline for more than five million scanned and OCR'd documents — data cleanup, transformation, ingestion into Ringtail, preparing and outputting productions to the courts. I also collaborated with the NYC Law Department IT team to optimize the Ringtail server infrastructure for performance and scalability. Separately, I used SQL and Tableau to provide data analytics for a class action suit arising from arrests at the Republican National Convention.

None of that was called "data engineering" at the time. But that's what it was.

After litigation support, I spent several years as a digital project manager in the Drupal web world — which meant I was now working alongside developers every day, living inside the build cycle from the management side. I understood sprints and deployments and the difference between what a client asked for and what they actually needed. I also started to notice, with increasing frequency, that I wanted to be on the other side of those conversations.

## The golden lining to a very dark cloud

A few months after my dad died unexpectedly, I got laid off from my DPM job. I was trying to figure out what came next when I realized I suddenly had something I'd never quite had before: the time and the financial resources — some of his life insurance — to do what I'd wanted to do for years.

I enrolled in Hack Reactor. I'd been dabbling with code most of my life, going back to BASIC in the early 80s, but this was the first time I'd had the space to go all in. I've thought about that timing a lot. Attending the bootcamp was the golden lining to a very dark cloud.

That was in September 2022. I've been at Swiftkick since April 2023, building full-stack features in Rails and JavaScript, writing more documentation than anyone probably expects, and gradually getting clearer about the kind of work I want to do.

## What I'm building toward

The through-line of my whole career — from the baseball card database to the WTC document pipeline to where I am now — is the same thing: building systems that handle complexity so that the people using them don't have to think about it.

The part of that work I enjoy most comes before the build: watching how a process really runs, finding where it breaks, and building the tool that fixes it. That's the work I'm aiming at next, as a forward deployed engineer, and AI is what makes it possible at a new scale. I'm working through a 34-week curriculum of six AI projects, each harder than the last: a personal knowledge base I can query from my editor, a system design assistant, a bug fixer that reads GitHub issues, opens pull requests and is built to resist malicious ones, a multi-agent product research tool, a travel planner orchestrated with LangGraph, and a capstone: an autonomous engineering agent that reads a repository, writes a fix, checks its own failures and opens a PR. I'm building that last one twice, once with LangGraph and once on Anthropic's Claude Agent SDK, and measuring the two against each other.

Every project ends the same way: a hand-built test set, a score, and what each task costs to run. I write each one up here when it's done, numbers included, because "how do you know it works?" is the question that matters.

Alongside the curriculum, I'm building a real product: [epiccollection.guide](https://epiccollection.guide) — a catalog and personal tracker for the Marvel Epic Collection and DC Finest trade paperback lines. It's something I wanted to exist for myself as a collector, and it's where I apply what I'm learning to a domain I actually care about. The AI features go in only after the project that teaches them: natural-language search first, then a chatbot that answers reading-order questions.

I like the technical side of project and product planning: architectural documentation, decision records, the work of thinking a system through before you build it. And I write documentation that I'd actually want to read, which turns out to be less common than you'd hope.

## The rest of it

I live in Western Massachusetts. I read obsessively — Brandon Sanderson's magic systems are basically API design, and Robin Hobb will break your heart in the most technically accomplished way possible. I am a dedicated Doctor Who person (the good years and the rough ones). I play solo TTRPGs, which is either a very geeky thing or a very writer-brained thing, possibly both. I have a deep and abiding appreciation for European dragons specifically, which is a hill I will die on.

If any of this sounds like someone you'd want to work with, or build something with, I'd like to hear from you.

[See my work →](/projects) · [Get in touch →](/contact)
