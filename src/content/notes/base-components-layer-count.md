---
title: "The cost of base components in long forms"
description: "Coming from Adobe XD I had the practice to create every similar form fields with a base component. However, if each screen carries around 20 fields with 8 variants each, the layer count explodes."
date: 2025-03-08
hero:
  image: ../../assets/notes/base_components.jpg
  alt: >-
    Diagram titled "Hidden layers also influence performance": a form with
    twenty fields, one of them highlighted, pointing at a stack of eight
    variant layers of which only the bottom one is filled in and marked visible
aiAssisted: true
---

B2B software basically is very process-driven and runs on forms, many forms. The screens I worked on usually carry around 20 fields at
once. Each with text inputs, selects, date pickers, checkboxes and each with a label, a
helper line and an error state.

When I migrated a library from Adobe XD to Figma, I brought a habit with me. In XD, I
created a base element and reused it wherever components shared similar characteristics. That’s how I was taught to
keep states consistent. Figma also has an advanced version of this concept, which means that a base component
contains all elements, and variants are created by showing and hiding layers as well as
swapping properties to ensure consistency.

The problem, however, is what each instance contains.

I had run into the same trade-off years earlier, on
[a student project where I built a component library from scratch](/projects/cookflow).
There it only cost me exploration time. In a production file it cost performance.

## Hidden layers are still layers

A base component holds the layers of everything inside the variants. If a field
has eight variants, the base holds the layers for all eight, and every
instance carries all of them, no matter if they are visible or not. Hidden layers
still sit in the file, they are still processed when the canvas renders in Figma.

On a screen with 20 fields, each field carries eight
variants worth of structure. The form shows 20 fields and weighs closer to 320.

Even worse is the topic nesting. If the text field component consists of a label base and
an input base component, these in turn, contain their own variants which means this multiplicates
at every level. Commonly there are two or three levels in a design system and this translates into a
an even slower file. During project work at WinCredit 3, we also received feedback about performance from the product team, which used Figma exclusively in the browser.

## What I changed

I no longer used base component as default and categorized the components not by their visual characteristics but by their logical properties. For example, a text input field and a date picker share common labels, paddings, margins and borders, but that
does not make them a single component by any means. This is also a known design principle of loose coupling and cohesion lent from computer science.

Three rules were the result:

- **Fewer variants per component.** If two variants never appear in the same
  context, they can be two components.
- **Boolean properties where one layer is changed.** For example a
  disabled state is wayyy cheaper as boolan than a variant.
- **Swappable instances instead of pre-built states.** One error line that
  gets swapped in are preferred rather than eight hidden ones, because this doesn't affect layer count.

This lead to files that got noticeably lighter, and the components in the design system got easier to explain to people who had to use them. Base components do have their standing and it was quite common between 2021 and 2023. Above all, they significantly reduced the effort required for small changes across components. Perhaps there are still use cases for base components, but I’m not sure if they can still be used everywhere, as they were back then.
