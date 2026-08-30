---
title: "Two token tiers, because Bootstrap already provided the third"
seoTitle: "Two token tiers were enough"
description: "I went into a workshop expecting to teach three token tier hierarchy and through the existing technical infrastructure of the proejct, I recommended two in the end."
date: 2025-06-29
hero:
  image: ../../assets/notes/two_tiers.jpg
  alt: >-
    Diagram titled "Third tier is handled by the CSS framework": three stacked
    tiers, with primitives and semantic bracketed as Figma and the component
    tier drawn as a dashed outline bracketed as Bootstrap
aiAssisted: false
---

When I first encountered the notion of tokens, 3-tier token systems, primitves, semantics… I just got confused. Some tutorials online also just deepend my concerns: why do I need Figma Variables if I can just use my Styles and so on and on. However, things clicked with these articles:

Alice Packard's
[Organize your variables in 3 levels of collections](https://www.alicepackarddesign.com/blog/organize-your-variables-in-3-levels-of-collections)
is what made me understand the model. Primitives, semantics, components clearly explained with
metaphors that I could also teach my peers about them.

Then
[Are we too pedantic with semantic?](https://medium.com/@disco_lu/are-we-too-pedantic-with-semantic-2de7d90b6be9)
by Luis Ouirach reframed the approach. It made clear that the model is a tool
and not a rulebook, and that following all three tiers when a project does not
need them is just an overkill. In computer science, you also don't build features in advance which might turn out useful, but mostly won't. This is also known as YAGNI (you ain't gonna need it). Especially the third tier gets exponentially larger to maintain with each component.

## The project

In the Finnofleet Schweiz AG team, we were three designers and two development teams of five
each. Also, we had 4 products to maintain with our Figma Designs, but the component library only provided support for one. The others resulted in detached instances or even an additional library to maintain. The front end was based on Bootstrap.

We only had influence on the Figma side. The task was to save time for the designers in creating new workflows for an upcoming product with another visual foundation. Changing the codebase was out of scope for that
phase.

I ran a workshop for the designers to introduce headless design components and its 3-tier token architecture. Initially, I wanted to set up three collections in Figma but during preparation and inspecting Bootstrap itself, I came to the following conclusion.

## The third tier was already there

Bootstrap ships its own component layer, which means the buttons, forms and cards already
carry CSS custom properties that bind meaning to a component. A component tier in Figma would have produced a
second, parallel component layer, one that had to be kept in sync with
something that already existed and was not in under our influence anyway. So the recommendation was primitives and semantics in Figma as collections, and the framework
keeps the component tier.

## Naming matched the code

Naming a token also had to align with the code convetions, since a developer opens
Dev mode in Figma and sees the variable name attached to a layer. If that name
does not exist in the code, the token layer has created a translation layer instead of
a common language.

Also, I tried to align naming as close to Bootstrap as possible. With unclear cases, we got in touch with developers and picked something that aligned with both of our mental models.

## What I am unsure about

The risk is the missing tier being needed later. If the team builds
something Bootstrap's component values cannot serve, someone has to add the
layer, and this might be a risk for drift than starting from scratch with it, especially when shipping deadline is tight.
