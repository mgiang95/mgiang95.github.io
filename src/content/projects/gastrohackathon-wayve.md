---
title: Exploring places through a wristband
subtitle: Hackathon with a tangible interface concept for screenless city exploration
description: >-
  In 24 hours our team built Wayve, a screenless wearable that guides tourists
  by touch and light instead of a display, and turns a wave into the signal
  that two strangers want to meet.
summary: >-
  Tourists walk through a city with their eyes on a map. We wanted to give that
  attention back without giving up orientation. Wayve is a wristband that
  answers with vibration and light, keeps the phone in the pocket, and treats
  meeting a local as a thing you opt into rather than book.
period: "2021"
role: Concept and Interaction Design
client: 2nd GastroHackathon
externalUrl: https://www.fh-salzburg.ac.at/en/study/ct/human-computer-interaction-joint-master/projects/wayve-a-wearable-device-for-tourists
keywords:
  - Interaction Design
  - Concept Design
  - Physical Prototyping
heroImage: ../../assets/projects/wayve-hero.jpg
featured: false
order: 8
achievements:
  - Social Impact Award and 3rd place at the 2nd GastroHackathon, Salzburg, November 2021
  - Working Arduino prototype and app concept built by five students in 24 hours
  - "Screenless interaction model: haptic and visual feedback instead of a display"
---

## Problem statement

A tourist in an unfamiliar place spends the day looking down at the phone. Every glance at the screen is a glance away from the street, and the more useful the app becomes, the more of the visit it consumes.

The 2nd GastroHackathon in Salzburg gave five of us 24 hours to build something for the tourism industry. Azur Mešić, Valeria Chavez-Klier, Ralf Vetter, David Maximilian Sauer and I entered as the _Gang of Five_. I worked on the concept and the interaction design.

![The team working at laptops and a breadboard during the hackathon, in hoodies reading "2. GastroHackathon, November 2021"](../../assets/projects/wayve-team.jpg)
_24 hours hackathon at Messezentrum Salzburg_

## Two ideas

The first idea was to stay screenless while exploring the city. If the device can only vibrate and glow, it cannot ask for a break reading session in the middle of a street.

The second was drifting. Rather than routing someone from sight to sight, we wanted to support just being out in the city and let the user follow whatever looks interesting.

## What the wristband does

Points of interest and local shops live in the map. When the wearer comes near to either one, the band responds with haptic and visual feedback, a pulse and the LED ring. It says _there is something here_ and nothing else. Whether to look is the wearer's decision, and it can be ignored without a dismissal gesture.

The phone stays in the pocket and becomes the place where the day is read back afterwards, not steered. The companion app holds the visited places as memories rather than as a live map to follow.

![Four app screens: a map of visited places in Salzburg, a memory of Barengasse, a lock screen reading "Your wristband is leading you. Put the phone away", and a memories view of Venice](../../assets/projects/wayve-app.jpg)
_The companion app with glances into past experiences_

## Meeting locals

The part I like most came out of turning guided tours around. Instead of booking a guide, locals wear the band too and can flag themselves as open to a random meetup. When an open local and a visitor are near each other, both bands give a hint. Then, you can walk up to the person. If both sides are willing, waving is the sign to connect.

## Building it in 24 hours

The prototype runs on an Arduino UNO in C++, with an LED ring and a vibration motor taped to a wrist. It is held together with masking tape and it does three things: register a wave, react to a point of interest, and light up. That was enough to put it on someone's arm and let them feel the interaction instead of hearing it being described.

## Outcome

The concept won the **Social Impact Winner and 3rd place** at the 2nd GastroHackathon on 7 November 2021, and the project was later featured by [FH Salzburg](https://www.fh-salzburg.ac.at/en/study/ct/human-computer-interaction-joint-master/projects/wayve-a-wearable-device-for-tourists). The code is on [GitHub](https://github.com/GastroHack/Wayve), and there is a [concept video](https://www.youtube.com/watch?v=wMQcfrJDEfM).

![The team on stage holding an oversized cheque reading "IMPACT Winner, Gang of Five"](../../assets/projects/wayve-award.jpg)
_The Gang of Five with the Social Impact Award and 3rd place, 7 November 2021_

The paradigms taught in our HCI studies were very helpful for the design process. While screen-based applications certainly have their advantages, expanding beyond this space allowed us to explore additional interaction mechanisms during this hackathon, which featured by chance also provided delicious food.
