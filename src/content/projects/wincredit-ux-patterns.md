---
title: Redesign and UX patterns for the new Software Generation
seoTitle: "UX patterns for a B2B credit platform"
subtitle: Guided workflows for WinCredit 3, a B2B credit tool
description: >-
  Within a cross-functional team I redesigned core features and established UX
  patterns for the new version of WinCredit. From high-fidelity screens and
  user journey maps to feedback loops with the development team.
period: 2024 – 2025
role: UX Designer
client: Finnofleet Schweiz AG
clientVia: HIS Engineering AG
externalUrl: https://finnofleet.ch/ch-de/loesungen/lendaro/
related: wincredit-design-system
keywords:
  - UX Patterns
  - Redesign
  - User Journey Mapping
foreword: >-
  This project is under NDA. The entry shows exemplary graphics and stays at the level of interaction mechanics.
heroImage: ../../assets/projects/BNI_redesign/BNI_redesign-hero.jpg
featured: true
order: 2
achievements:
  - Modal-based editing mode that shows the consequences of a change before it is logged on the database
  - Dashboard scoped against feature bloat, with progress feedback for data synced from multiple databases
  - Journey map of the credit extension case across the business applications
  - UX patterns carried into the application through component review with the development team
aiAssisted: true
---

## Overview

Finnofleet Schweiz AG offers WinCredit, a B2B credit software solution, which provides an overview of credit initiation and administration for individuals and legal entities. After more than 20 years in
use, the application had an outdated UI and required updates to support cloud
migration with _WinCredit 3_, usability became a key part of the new
software generation.

As part of a cross-functional team that included business analysts, product
owners, developers, and designers, I redesigned core features
and established UX patterns for WinCredit 3. My
responsibilities involved the initial setup of the design system to
UX research and UI-design. Together with the team,
we defined requirements and mapped user flows. I created high-fidelity screens
that visualized new concepts, helping us gather feedback and align on the
development process.

## Problem statement

The main task was to redesign the core features from the predecessor. These
features were unrestrictive, allowing users to add or remove information
freely, often without understanding the consequences. Additionally, the B2B
software had extensive client-side customization, as businesses had different
processes on the same topic. This flexibility, while valuable, led to
inconsistencies and confusion among users and stakeholders maintaining the
software.

![Credit line screen in WinCredit 2 with a dozen unstructured input fields, two date fields filled in different formats, a free-text notepad, and no summary before saving](../../assets/projects/BNI_redesign/BNI_redesign-unrestricted_input.jpg)
_Input masks were unrestrictive, which led to inconsistencies and confusion among users_

## Guided workflows for core functions

The flexibility of the legacy software often led to errors and required very
specific inputs. Our goal was therefore to create guiding workflows without
compromising flexibility.

We redesigned input methods based on data gathered from WinCredit 2 to guide
users through a modal-based editing mode. This enabled secure data manipulation
in business processes while maintaining consistency across the
platform. This way of guidance also ensured that users
were aware of the impact of their actions. Not only did the redesign simplify
the core functionality, but also maintained the customizability required for
different clients, such as the complexity of a notepad field.

![A modal titled Edit credit line over the dimmed WinCredit 3 screen: limit and date fields on the left, toggles on the right showing the effects of the change (recalculate interest, notify the branch, reset the rating), and a confirm button that writes to the database](../../assets/projects/BNI_redesign/BNI_redesign-editing_mode.jpg)
_Modal-based editing masks ensured that users were aware of the impact of their actions_

## The dashboard

Another main task involved the development of a dashboard. Initially, the
requirements contained a wide range of features that, from a UX perspective,
cluttered the workflow.

Dashboards are often promoted as essential tools to clients, but following
[Taras Bakusevych](https://uxplanet.org/10-rules-for-better-dashboard-design-ef68189d734c),
the development should be done later in the process to avoid feature bloat.
However, from a business perspective, they are often highly sellable.

Within this context, we challenged the value of the dashboard. Through client
feedback and the notion of UI density by
[Matthew Ström](https://matthewstrom.com/writing/ui-density/), we streamlined
the interface by removing redundant features, focusing on key functionalities
that aligned with user needs according to the information density and time to
fulfil the task, and making the dashboard a vital pivot point in the user
journey.

![Dashboard wireframe keeping the reports chart, notifications and messages, while the personal greeting line and the weather widget are crossed out](../../assets/projects/BNI_redesign/BNI_redesign-dashboard_scope.jpg)
_From a UX lens, we challenged the value of some features in the dashboard_

## User journey map and complexity reduction

One feature involved the use case of extending the conditions of a credit
contract. These cases had numerous dependencies, and in most instances, the
data couldn't be mutated during the fixed term. My role in this process was to
map out all conditions involved, providing an overview across multiple systems
and applications.

This journey includes several business applications, required data from
different databases, and involved various user roles (such as final
verification). I collaborated with business analysts to create a visual map
that displayed the entire workflow. With this artifact, we questioned
several processes, dialogues and inputs that
turned out to be unnecessarily complex. In addtion, it acted as a foundation
for refining workflows and ensuring alignment across stakeholders which improved
the overall efficiency of the process.

![Journey map across two applications: sales find the dossier and request a change in WinCredit, back office checks the terms in core banking where fixed-term data cannot be mutated and releases the change for verification, with data pulled from a core banking, limit and rating database](../../assets/projects/BNI_redesign/BNI_redesign-journey_map.jpg)
_The user journey map compressed the entire use case to question elements in the requirement list_

## Collaboration with development and analysis

I worked closely with the dev team to ensure that design concepts were
technically feasible. An
example of this collaboration occurred during the dashboard development, where
issues arose with syncing data automatically from multiple databases. From a
UX perspective, we offered solutions focusing on transparency. We introduced
concepts of progress feedback (such as a "last updated" timestamp), or a
manual refresh option with status indicators to give users control within the
technical constraints.

The same loop ran with the business analysts, who held the domain knowledge
about credit processes that neither design nor development had. Brown-bag
sessions carried the principles back the other way, so the patterns we agreed on
were understood by everyone who had to build or specify against them.

![Three databases feed one dashboard widget, one of them delayed by six minutes; the widget answers with a last-updated timestamp, a manual refresh button and a status dot per row that marks the delayed source](../../assets/projects/BNI_redesign/BNI_redesign-sync_feedback.jpg)
_Data-sync issues were addressed by methods like timestamps and a manual refresh_

## Challenges faced

Gaining velocity was the main challenge in a newly established,
multidisciplinary team. As a UX team, we provided deliverables such as reviewing HTML/CSS code architecture
to ensure the correct implementation and accessibility of the components.

Another challenge was that some features were initially conceptualized without
technical feedback, which became tangible during the
design phase. To address this, we established early feedback cycles with two representatives from
the development team to discuss technical feasibility. This
proactive approach prevented issues and reduced friction as the project
progressed.

![Four states of a submit button (default, hover, focus and disabled) next to its SCSS, with the missing focus ring marked on the focus state](../../assets/projects/BNI_redesign/BNI_redesign-component_review.jpg)
_As UX team, we supported the development team with component construction_

## Outcome

Neither user research nor product KPIs were accessible to us in the design team. What we could establish was the
review process: every pattern went through component review with the development
team before it shipped.

In the end, our team streamlined the collaboration process,
improving it with each sprint. Our redesigns of the dashboard and core
features followed the principle of UI density, guiding users through the
workflow with clear interaction patterns and less visual clutter.

## Lessons learned

Pragmatism in UX has always been about balancaing out ideal design solutions with real-world constraints such as
technological infrastructure, user needs, and business goals. This was also the case for WinCredit 3. The success of our work wasn't only about making the software visually appealing. But also making it
user-friendly, scalable, and adaptable to future developments. We achieved this primarily through collaboration and the early involvement of relevant stakeholders.

## Shoutout

Thanks to Sonja and Rafael, I got the opportunity to work on
this project. Their high-level UX design approach was impressive and something
I aim to apply in future projects. Lastly, I appreciate the development team,
especially Damian, for their technical explanations on the context.
