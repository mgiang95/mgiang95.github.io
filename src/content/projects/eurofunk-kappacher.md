---
title: Moving an Emergency System into the Dashboard
seoTitle: "Emergency system in the vehicle dashboard"
subtitle: Industry project on in-vehicle software for fire brigades and paramedics
description: >-
  A law banned the extra screen in emergency vehicles, so the system had to move
  into the car's infotainment display. We researched user practices first and translated insights into design guidelines and a prototype.
summary: >-
  Rescue vehicles carry a mounted display for navigation, unit status and
  contact with the command center. New regulation banned that extra screen, so
  everything had to move into the vehicle's own infotainment system. Our team
  studied how crews actually work before drawing a single screen.
period: 2021 – 2022
role: UX Researcher
client: eurofunk Kappacher GmbH
externalUrl: https://www.eurofunk.com/products/command-control/resqnect-mobile-apps/
keywords:
  - User Research
  - Contextual Analysis
  - Prototyping
heroImage: ../../assets/projects/eurofunk/eurofunk-hero.jpg
featured: false
order: 7
achievements:
  - Contextual inquiry with the Salzburg fire brigade and Red Cross paramedics, analysed into four themes
  - Interactive prototype tested in a self-built vehicle cabin
  - Features from the concept picked up for the actual implementation of the product
---

## Problem statement

eurofunk builds the command centers and communication systems behind emergency services in the DACH area. Their rescue vehicles carry a mounted display for navigation, unit status and contact with the command center. New regulation banned that extra screen because it blocks the driver's field of view, so the whole system had to move into the vehicle's own infotainment display.

![The current mounted data terminal in a rescue vehicle cabin, blocking part of the driver's view](../../assets/projects/eurofunk/eurofunk-current_system.jpg)
_A physical model of the current mounted data terminal in a rescue vehicle cabin, blocking part of the driver's view_

The old display was a dedicated device with its own hardware layout. The infotainment system is a fixed 9.2" screen at 1280×640, further from the driver and shared with the car's own functions. To address this challenge, we gathered as four UX researchers to conduct field studies.

![Four places from the field visits: command centre, fire station, command vehicle and driver cabin](../../assets/projects/eurofunk/eurofunk-contextual_inquiry.jpg)
_Guided tours through the context, since observing a live operation was out of scope_

## Field findings

Initially, we interviewed five crew members at the Salzburg fire brigade and the paramedics in Traun, consisting of veterans with over fifteen years experience and newcomers who only knew the current system. eurofunk gave us tours of their command center, the fire station and the driver cabins. Our research notes where clustered from roughly 400 notes into an affinity diagram resulting into four themes and 14 design principles.

![The four themes from the affinity diagram, next to the fire brigade's card index of fixed points](../../assets/projects/eurofunk/eurofunk-themes.jpg)
_Four themes from the affinity diagram. The card index holds the fire brigade's fixed points_

For example, the division of labour is strict: the driver drives, wgich is already hard enough under blue lights, while the co-driver handles all communication channels. Furthermore the crews also had systems around the software. The Salzburg fire brigade navigates by a memorised system of fixed points across the city and treats the built-in navigation as a backup. Actually, they asked for fewer features and not more. Especially to keep user flows close to current practices and command center contact with clear feedback in the interface.

## Concept and prototype

We wrote two scenarios from real operations, a burning bus on a country road for the fire brigade and a double ambulance transport for the paramedics. I was responsible for the research study and UI concept, and set up a small component library in Figma for the team to build consistent UI for the flow.

![The prototype running in the vehicle dashboard, with navigation and operation details side by side](../../assets/projects/eurofunk/eurofunk-prototype.jpg)
_Navigation for the driver on the left, status and command center controls on the co-driver's side_

The layout follows the division of labour we found: map on the driver's half, the co-driver's controls on theirs. Nine status colors carry the unit state, contrast-checked in both a day and a night theme. We viewed every screen on a tablet at real size and enlarged the elements, because in a cabin the display sits farther away than a phone.

## Testing in a cardboard cabin

We built a mobile car cabin out of cardboard with a steering wheel and a tablet as the dashboard, so we could carry it into the fire station and run the scenario with staged distractions inside the user flow.

![Self-built cardboard dashboard with a steering wheel and a tablet showing the prototype](../../assets/projects/eurofunk/eurofunk-cabin_simulation.jpg)
_Self-built cardboard dashboard with a steering wheel and a tablet showing the prototype_

The testers liked the slimness and the pairing of navigation with the information panel. They also told us the detail view should own the full screen, since for an experienced commander the route is secondary, and that nine status colors were more than anyone needed.

## Outcome

The workflows of fire brigades and paramedics turned out different enough that it didn't fit into on interface. Our approach provided a solution that aligns with the processes of the target group. We understood that especially in hectic situations that emergency units don't want to be distracted by overwhelming functionality. eurofunk took inspiration from our themes and implemented several features of the concept into the actual implementation of the product, which ships today as [resQnect DRIVE](https://www.eurofunk.com/products/command-control/resqnect-mobile-apps/).
