---
title: UX Concept guiding Households Energy Usage
subtitle: User research on load shifting activities of households with solar panels.
description: >-
  Solar power peaks usually at midday, while households consume before and after working hours. I
  prototyped an assistant and studied eight solar households to conclude design strategies for a mobile app.
summary: >-
  Solar panels produce most usually at midday, when nobody is home. Closing that gap by
  hand is tedious work. I designed AVA, a prototype energy assistant, and ran a
  three-stage study with solar households to learn which routines a system can
  take over and which ones it must leave alone.
period: 2021 – 2022
role: UX Researcher
client: Salzburg AG
keywords:
  - User Research
  - Persuasive Design
  - Prototyping
heroImage: ../../assets/projects/ava/AVA-hero.jpg
featured: false
order: 6
achievements:
  - Three-stage user-centered study (expert workshop, pilot, eight solar households across Austria and Germany)
  - AVA reached over 1,500 users in the initial rollout
  - Household member focus carried from the research into the shipped product, where it is still a key feature
  - Five empirical themes and four design strategies for load shifting technology
---

## Problem statement

Solar panels produce most around midday, while households consume before and after working hours, when someone is at home. However, energy surplus is either stored in an expensive battery, the EV or sold back to the grid at an unfavorable rate.

![Two curves over 24 hours: solar production peaks around midday, household demand peaks in the morning and evening; the midday surplus is stored in a battery, charged into the car or sold back at a low rate](../../assets/projects/ava/AVA-solar_mismatch.jpg)
_Energy demand and solar peaks rarely line up. What the household does not use is stored or sold back to the grid cheaply_

This behavior is also known as load shifting: moving consumption to the hours when your own panels are producing. Which is already reality in households, but often done manually. It means checking the weather, the tariff, the generation forecast and tasks around the household. They balance their routines around the energy production. Research also shows that this kind of behavior change fades once the novelty wears off.

After this insight, I structured the research in three stages of user-centered design, each one testing the assumptions of the prevoius stage.

![Three research stages side by side — a workshop with four experts, a prototype tested with seven solar and EV users, and a main study with eight solar households — each with its methods and its outcome](../../assets/projects/ava/AVA-research_stages.jpg)
_A user-centered process from ideation to synthesis in three stages_

## Stage 1: the workshop

I ran a workshop with four experts from software development, business development and data science. Through Brainstorming techniques, [the Golden Circle](https://simonsinek.com/books/start-with-why/), and user scenarios, we sharpened the vision of the product. User journeys helped a lot to translate user needs into feautres, as we followed a persona through a normal day and marked where the system would have to speak up.

![A board mapping a morning routine into thirteen steps across four rows: the persona's motivation, the action taken, the app screen involved and what the assistant says](../../assets/projects/ava/AVA-user_scenario.jpg)
_Morning routine scenario mapped across motivation, action, app and meta layers_

The result was AVA, an assistant to support on the following use cases: transparency about what energy costs right now, knowledge transfer in the form of recommendations, and automation for appliances during peak solar hours.

## Stage 2: prototype and pilot

I built AVA in Figma from low fidelity upward and used the [Persuasive Systems Design framework](https://aisel.aisnet.org/cais/vol24/iss1/28/) by Oinas-Kukkonen and Harjumaa to choose its mechanics deliberately. Such as reduction and liking throughout, simulation for the cost forecast, self-monitoring for the saving widgets, suggestion and reminders for the recommendations and social role for the push notifications.

![Three AVA screens, each labelled with the persuasive mechanic behind it: recommendation cards with saving widgets, a cost forecast drawn as a twelve-hour clock dial, and the ecosystem view with every connected device arranged around the user](../../assets/projects/ava/AVA-prototype_mechanics.jpg)
_Part of the screens used for the pilot study: recommendations, cost forecast and ecosystem_

Seven users with either solar panels or an electric vehicle tested it. They commented on and critiqued the concept such as the voice and text input, because nobody wanted to start a conversation with their energy assistant. Rather, they expected it to notice things on its own. The energy profile moved into the ecosystem, where the tariff and the panels already lived. The clock metaphor for the cost forecast was addressed, since people wanted to plan further than nine hours ahead. Device photos became icons, and the palette shrank.

![Two before-and-after pairs from the pilot: the cost forecast turns from a nine-hour clock dial into a scrollable tariff chart, and the recommendation screen drops its voice input for a home screen with saving widgets](../../assets/projects/ava/AVA-iteration_pairs.jpg)
_What the pilot changed. The clock was the clearest failure and the easiest fix_

## The turning point

During research, I read [Strengers' critique of the "Resource Man"](https://dl.acm.org/doi/10.1145/2621931): the assumption, built into most energy solutions, that people respond rationally to consumption data. However, it does not necessarily apply to households. They respond to schedules, habits and each other. That theme reframed the trajectory. The question stopped being how to display energy data well and became how load shifting is actually practiced at home.

## Stage 3: eight households

The main study involved eight solar households in Austria and Germany, recruited for a range of gender, age and household size. For the interview, I showcased a narrative called One Day with AVA which got tailored to each participant. Transcription followed and the output was analyzed with the affinity digram method.

![Affinity board with hundreds of sticky notes grouped under headings such as UX/UI design, usage, transparency and changes, with one cluster magnified to show the participant quotes it holds](../../assets/projects/ava/AVA-affinity_diagram.jpg)
_Over 1,200 notes sorted into 41 categories, then narrowed to five themes_

## What the households said

Load shifting is a household activity, not an individual one. There is usually one enthusiast who bought the panels and keeps recruiting everyone else, and the chores that consume the energy are spread across people. Only large appliances get shifted, since scheduling small ones costs more attention than it saves. In addition, new unwritten rules appear: run the machines one after another, never overnight, bake bread when the sun is out.

Comfort turned out to be the hard limit. Participants shift what they can and pay for the rest rather than lower their standard of living. Notifications were the second limit: every smart device in the house already has an app, so more messages read as noise. People only wanted to hear about mistakes and conflicts. And trust needs an explanation, as one participant put it: "I need to know the consequences of following the advice I am given."

The motives had shifted too. Money outweighed the environment, which contradicts comparable studies. Those related studies were run before the pandemic and the 2022 energy crisis.

## Outcome

The thesis produced five empirical themes on how energy demand and technology are woven into domestic routines, and four design strategies built on them: design for household diversity, support through scheduling and automation, account for regulation beyond the household, and design for long-term behavior rather than short-term compliance. Therefore, an assistant might be able keep people involved in their own energy use, not quietly take it over, because agency is what makes the change last.

After research,
[AVA](https://presse.salzburg-ag.at/news-ava-app-die-persoenliche-energie-steuerung-fuer-daheim?id=177009&menueid=30119&l=deutsch)
launched from scratch and reached over 1,500 users in its initial rollou. It runs today under the enox brand as [_enox.coach_](https://www.enox.energy/de-at/enox-coach/enox-coach-experience). One of the finding remains in the rebrand: the app is not built for one person but for the household.

## Lessons learned

The pilot study became an important turning point in the project because it revealed a contradiction between the theoretical assumptions and the brief I was working with. It also changed how I approached the method. Adapting the scenario to each participant required around an hour of additional component work, but it resulted in more meaningful engagement than I had observed with a standard feature demonstration.
