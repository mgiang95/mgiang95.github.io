---
title: Rebuilding Fleet Management Software around Modules
seoTitle: "Modular fleet management software"
subtitle: connect:desk, a desktop app for analysing connected forklift and truck fleets
description: >-
  Years of added features left the UI cluttered and slow for large fleets. We
  made the software modular, so customers enable only the functions they need.
summary: >-
  connect:desk analyses forklift data used by small warehouses
  to international companies. This one-size-fits-all approach had bloated the software. Our design team separated the applications into moduls, redesigned the UI and maintained the component library underneath.
period: 2018 – 2020
role: Interaction Designer
client: Linde Material Handling GmbH
clientVia: stellar design und engineering GmbH
externalUrl: https://www.linde-mh.ch/de_ch/Loesungen/Flottenmanagement/connect-desk/
keywords:
  - Modularization
  - Facelift
  - Design System
heroImage: ../../assets/projects/connect_desk/connect_desk-hero.jpg
featured: true
order: 3
achievements:
  - Software split into modules that customers could configure functions that are actually being used
  - New features such as Zone Control, battery management and driver reports
  - Component library rebuilt off skeuomorphism on Atomic Design, with naming conventions aligned to the development team
---

## About connect:desk

Linde Material Handling GmbH, a leading industrial truck manufacturer, offers
_connect:desk_ as complementing software tool. It provides an overview in
managing and analyzing data from connected vehicles. This enables
features like accident detection, usage data and further detailed reports on
vehicle performance.

![The connect:desk dashboard in Linde red and grey: vehicle messages, a shock counter, fleet age as a donut chart, total usage hours and a panel of quick links](../../assets/projects/connect_desk/connect_desk-dashboard.jpg)
_connect:desk provides an overview in managing and analyzing data from connected industrial trucks with features such as the dashboard_

## Challenges and contribution

Initially intended as an integrated system with a specific, limited use case
in mind, connect:desk experienced feature bloat over time. New features and
reports were necessary due to emerging technologies such as electric engines
or fuel cell forklifts. However, customers spanning from small warehouses to
large international organisations had different requirements to expand the software. Therefore a
rigid software led to a cluttered UI with unnecessary complexity and
performance issues.

I worked alongside a multidisciplinary team (with 4 designers, 5 developers,
a product owner and a technical translator) to enhance the software's
usability and functionality.

Our design team tackled this by:

- Conceptualizing new modularization features
- Updating the UI
- Evolving and optimizing the design system

![The administration screen stacks six top-level tabs, two sub-tabs below them, three setting groups in one panel, a six-step breadcrumb and a wide table underneath](../../assets/projects/connect_desk/connect_desk-feature_bloat.jpg)
_Feature bloat led to a cluttered UI, causing issues due to insufficient space for new features and reports_

## Modularizing the software

The software grew bigger and modularization became an essential feature for users to tailor the interface according to their needs. We addressed this challenge first by mapping out cross-dependecies of features and highlighting side-effects of deactivating features through their account settings. This was also a process with sensitive dependencies where access was restricted and this was solved by an additional permission system to prevent unauthorized adjustments.

THis approach also involved close collaboration with the
development team. It was crucial to update the component library regularly and
maintain system stability across the platform, ensuring that new or modified
features integrated seamlessly with existing ones.

![The same administration screen with its modular parts numbered (zone control, crash detection, pre-op check, usage rules and assignment), each switchable in the account settings behind a separate permission](../../assets/projects/connect_desk/connect_desk-modules.jpg)
_Modularization enabled toggling features, ensuring usability and stability through careful dependency and permissions mapping_

## Introducing zone control

A huge addition to the software was the introduction of the feature Zone Control. Physical transmitters are placed in the warehouse allowing users to
define specific geo-fences where automatic rules like speed regulations could
be applied to vehicles.

This feature required new UI elements, such as draggable radii for adjusting
zone sizes and map navigation tools. After several briefings with the
engineering team, we designed these elements, drawing inspiration from map
tools like OpenStreetMap and canvas-based tools like Illustrator and Sketch.
We created a concept where users could place anchors on the UI, representing
the transmitters in the warehouse. These anchors can be grouped to apply rules
such as speed limits or lift height restrictions.

Challenges arose due to different input methods and workflow integration. The
internal engineering tool allowed quick, flexible changes. In contrast,
connect:desk required a more rigid approach, with inputs validated in an
editing mask before saving. It is necessary to consider that setting up
anchors in the warehouse and mapping them in the UI is sensitive work,
typically done by service technicians. Also, rules mostly stay unchanged, thus
an additional control layer prevents modifications by accident. Our focus with
this concept was on balancing flexibility with reliability, making sure the UI
was both intuitive and secure for various user needs.

![The zone editor over a warehouse floor plan: zone markers listed by MAC address, geo-fences drawn as overlapping radii on the plan, and a mask for mounting height and radius that has to be saved before it applies](../../assets/projects/connect_desk/connect_desk-zones.jpg)
_The feature required new UI elements, such as draggable radii for adjusting zone sizes and map navigation tools_

## Modernizing UI and component library

As part of the connect:desk redesign, our team focused on modernizing the UI,
originally released in 2012 when skeuomorphism was still broadly represented.
With stacking features and newly introduced UI elements, we faced performance
issues, especially for clients managing larger fleets.

Our exploration involved several design variants from smaller adjustments to more radical redesigns. In the end, we chose an approach where we retained the existing information architecture and focused on changing assets, subtle color adjustmenets. Also the technical limitations of JavaFX were considered for future design feature updates. Key UI elements
like buttons, input fields, and the app frame were updated. The modularization was the part that mattered for load times, since a client no longer paid for functions their site never opened.

Removing skeuomorphism and transitioning to a cleaner, more modern design
required us to adjust the component library which followed
[Brad Frost's Atomic Design methodology](https://atomicdesign.bradfrost.com/chapter-2/).
During the process, we streamlined naming conventions,
which were aligned with the mental models of the development team, ensuring consistency in the final components.

![Four connect:desk screens after the facelift, stacked in an isometric row: a shock scatter plot, an availability bar chart, a zone donut chart and the dashboard](../../assets/projects/connect_desk/connect_desk-isometric.jpg)
_The facelift removed skeuomorphic patterns and transitioned to a cleaner, more modern design_

## Outcome

connect:desk shipped as a modular product: customers now enable the functions
according to their needs and requirements. We had no measured baseline to compare
against, but the feedback from customers and from our the service teams was
consistent. The software felt noticeably faster, especially for the large
fleets that had suffered most from the clutter.

Zone control, battery management, driver reports and smaller quality of life updates went live as new features,
and the component library came out of the project in a state where the next
feature could be built from existing parts instead of new ones.

## Lessons learned

Working along with a competent design team with refined processes allowed me to learn multidisciplinary collaboration. Throughout the project and spanning over across design teams, we developed our best practices and shared insights. The experience highlighted the
importance of collaboration and keeping a flexible design system, grounded in
Brad Frost's Atomic Design paradigm, to manage scalability and changes during the
product life cycle.

## Shoutout

Thanks to the Marcel, Kai, Michael and Kim at stellar design und engineering GmbH, who challenged me daily
to push my design skills to their boundaries and expand my knowledge of the tools.
