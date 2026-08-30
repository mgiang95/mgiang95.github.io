---
title: Migrating the Component Library from Adobe XD to Figma
seoTitle: "Component library: Adobe XD to Figma"
subtitle: A scalable design system for WinCredit 3 and three sibling products
description: >-
  As part of the WinCredit 3 project, I migrated the component library from
  Adobe XD to Figma and established a standardized, production-ready design
  system used across multiple products.
period: 2024 – 2025
role: UX Designer
client: Finnofleet Schweiz AG
clientVia: HIS Engineering AG
externalUrl: https://finnofleet.ch/ch-de/loesungen/lendaro/
related: wincredit-ux-patterns
keywords:
  - Design System
  - Component Migration
  - Figma
foreword: >-
  This project is under NDA. The entry shows exemplary graphics and stays at the level of interaction mechanics.
heroImage: ../../assets/projects/BNI_DS/BNI_DS-hero.jpg
featured: true
order: 1
achievements:
  - Production-ready design system for four products on one core library, around 50 components
  - Up to 44% fewer layers in form fields after removing the base components underneath them
  - Onboarded up to 15 people onto Figma across development, analysis and product, plus component usage guides for three designers
  - Design processes such as deprecation mode, starter kits, basic variables introduction
aiAssisted: true
---

## Project context

WinCredit is a B2B credit software solution that provides an overview of credit initiation and administration for both individuals and legal entiteis. With _WinCredit 3_, the application moved from a Windows desktop client to a web application built in Angular. Also its design foundation had to move with it, rebuilt on top of Bootstrap as CSS Framework.

As part of the _WinCredit 3_ project, our design team migrated the component library from Adobe XD to Figma. The goal was to establish a scalable and efficient design system that could support not only _WinCredit 3_ but also
other company software products. This system became a central source of truth, accessible to designers and stakeholders for assets, common patterns and code components.

There was a central design language, but individual child themes were derived depending on the project. Since every product had Bootstrap 5 as foundational framework, this would also streamline processes within the design team.

![Layer diagram: Bootstrap 5 as the base, one central design language with a single set of components above it, and a theme layer per product that overrides colour, type, spacing, assets and radius for four products](../../assets/projects/BNI_DS/BNI_DS-css_hierarchy.jpg)
_There was a central design language, but individual child themes were derived depending on the project_

## Problem statement

Before the project began, Adobe XD was the main tool to design components, but it had become outdated in recent years. Tasks like creating high-fidelity screens became increasingly tedious as projects grew in complexity.

The other two designers had primarily been focused on cross-functional work and meeting project deadlines, which left less time for the maintenance of the compoents.

Although an initial cost-benefit analysis suggested that migrating to Figma might not be essential, growing design requirements, new functionality, and the launch of WinCredit 3 made the transition viable.

![Four feature cards on a column grid, two of them sitting off the grid by 10 and 26 pixels](../../assets/projects/BNI_DS/BNI_DS-layout_inconsistencies.jpg)
_Growing design requirements contributed to some inconsistencies_

## The visual audit

To maintain design integrity, I conducted a visual audit of the existing
assets and components to gain an understanding of the environment. The beginning involved
taking inventory of the actual implementation and compairng it with the
components in the design file. The styles were reviewed to identify inconsistencies and outdated classes.
Also, visual qualities of the elements, such as color,
typography, and spacing were investigated for inconsistencies and making
necessary adjustments to bring them up to standard.

![Audit grid of six components (button, field, checkbox, table, modal and tabs) with the deviating versions marked in red above the corrected ones labelled radius, spacing, state, divider, colour and type size](../../assets/projects/BNI_DS/BNI_DS-audit.jpg)
_The visual audit consisted of taking inventory of the actual implementation and comparing it with the design components_

## Component library migration

I was responsible for transitioning the entire component library from Adobe XD
to Figma. For the process I drew inspiration from articles by
[Alice Packard](https://www.alicepackarddesign.com/blog/12-ways-to-make-your-figma-components-more-delightful-to-use)
and the
[design team of Doctolib](https://medium.com/doctolib/building-smarter-figma-components-crafting-for-efficiency-91704229643)
while adhering to the QA standards specified by the team.

This process involved rebuilding each component from scratch and I established patterns for layer naming conventions
and usage guides to improve clarity. During the transition, I encountered initial performance issues with stakeholders, particularly related to layer count and file size, which I addressed by optimizing the components, for example by reducing hidden layers
and separating loaded design files in feature epics.

![Two layer panels side by side: a deep stack of generically named and partly hidden groups in Adobe XD, next to a flat Figma button with named layers, three variants and a usage guide](../../assets/projects/BNI_DS/BNI_DS-component_migration.jpg)
_Components were built from scratch adhering to specified QA standards_

## One library for four products

Standards for design components and interaction patterns were defined in a library in collaboration with the design team. It follows
[Brad Frost's atomic design paradigm](https://atomicdesign.bradfrost.com/chapter-2/) while reflecting the documentation structure of Bootstrap 5, which is the visual code base of the product family. Instead of atoms, molecules and
organisms, we categorized our files into components, layout, forms and content. This step helped to ensure that all designers and developers were able to navigate across four different products.

Buttons, form fields, tables, modals and navigation carried across all of the four products and became the core library, while components that only one domain required stayed in that product's own files. Therefore, a change made for one could no longer influence into three others. Visual differences ran through the theme layer instead of through duplicated components and each product overrides color, typography, spacing, assets and border radiuses on the same Bootstrap foundation.

![A core library split into components, layout, forms and content feeds four products; each product links the shared components and keeps its own domain file, so a change there can no longer ripple into the other three](../../assets/projects/BNI_DS/BNI_DS-file_hierarchy.jpg)
_The hierarchy of the design files reflected the Bootstrap 5 documentation_

## Keeping the components and the workflow current

As part of my responsibility, I continuously improved the components based on feedback from the design team. For example, I set conventions to leverage advanced design components such as instance swap properties (before Figma implemented them natively) and starter kits to streamline the workflow. This ensured that the components not only met the current project requirements, but were modular to implement in future applications.

With new component iterations, I introduced a process to indicate and archive deprecated components (inspired by the
[Verizon product team](https://www.youtube.com/watch?t=703&v=LjFIUk1MNp8&feature=youtu.be)).
Also, the screen design workflow was improved by introducing starter kits for more complex components. Accordions, modals or tables consisted of more several basic building blocks. These starter kits included all the necessary blocks with a guide and became important tools for other
designers, allowing them to quickly implement standard components without having to start from scratch.

![A Figma assets panel in which the component Input / date is flagged as deprecated and points to Input / date-picker as its replacement, then moves into an archive kept for reference instead of being deleted](../../assets/projects/BNI_DS/BNI_DS-deprecation.jpg)
_A deprecation process indicated and archived outdated components_

## Stakeholder education

Finally, I held brown-bag sessions to onboard the design and development team. Up to fifteen people took part: the developers, three business analysts, the product manager and the product owner, with a separate deep dive on component usage guides for the three designers. These sessions ensured that everyone involved could get familiar with Figma and navigate through the new design system in their
respective roles. It also involved weekly open hours to improve component composition and monthly sessions to discuss further opportunities such as
implementing variables or plugins.

![Session schedule over 20 weeks: three onboarding sessions in the first weeks, weekly open hours throughout, and a deep dive on topics such as variables and plugins every fourth week](../../assets/projects/BNI_DS/BNI_DS-brown_bag_sessions.jpg)
_Brown-bag sessions helped to introduce how to navigate through the file structure_

## Challenges faced

My main challenge was to create an appropriate shared resource and understanding for all stakeholders, while ensuring that this design system was ready for production. Whilst I had experience of setting up Figma components
from previous projects, in most cases the system was set up for mostly designers. Therefore, this project required attention to detail as well as collaboration between the different disciplines and the pace to finish deliverables.

Another challenge was the performance of the components within Figma. We had issues with loading times, as all the designs were located in a few files. Separating them into more cohesive pages was one option, but the sustainable solution was to rework the component files themselves. The largest gain came from the form fields. Each of them was assembled from base components, which had been convenient to build with, but meant every field carried the whole nested stack with it. Rebuilding the fields without that layer reduced their layer count by up to 44 percent.

## Outcome

Neither user research nor product KPIs were accessible to us in the design team. What we could
observe was the system side and the feedback from the people building on it.

Our component library shipped with around 50 components, from Bootstrap defaults to
product-specific patterns, reused across four products instead of maintained
per product. The designers reported that the starter kits took most of the work
out of building tables, and that one central library instead of four made
maintenance tractable. From the development side, the feedback was that having
every component documented with all its states made the specifications readable.

## Lessons learned

Looking back, the decision to migrate to Figma was a crucial step in future-proofing the design system, both for this and future projects. In an earlier design job in 2021, I had suggested the creation of a dedicated "librarian" role to manage component libraries.

This project highlighted the significance of that role even more, as maintaining a healthy design system requires ongoing attention. In the end, it was a balancing act between the maintenance of the library and the primary
goal of shipping deliverables.
