---
title: "You can do that with CSS?"
description: "Travelling to Amsterdam for CSS Days."
date: 2025-06-26
hero:
  image: ../../assets/notes/2025-css_days.jpg
  alt: >-
    Three photos from CSS Days in Amsterdam: a speaker in front of a slide on
    RTL styling, the audience in the vaulted conference hall, and two attendees
    talking during a break
  caption: CSS Days 2025, Amsterdam
---

I spent two days at CSS Days in Amsterdam on June 13th 2025 with lots of great coffee. The common theme of most talks showed future capabilities of CSS which used to be hacked around with JavaScript. Also, the traditional responsive design approach with viewport breakpoints is slowly getting replaced with container queries.

## Interactivity without JavaScript

The `<dialog>`-tag and `showModal()` provides the focus behavior and, the modal and the background dim. `popover` provides the dismiss feature and top-layer placement and `<details>` handles disclosure. Before this update, third party extensions like Popper and Floating UI were needed to create these features.

What does it mean for us? Fewer lines of code and functionality like keyboard handling, focus order and the accessibility tree for free. Since its set up natively in the browser, it is also useful and tested for assitive technology.
For example, my portfolio provides disclosures that are `<details>` and the table and timeline component on the
about page are radio inputs with `:has()` with no JavaScript at all.

## Built-in doesn't automatically mean accessible

A native element is usually preferred to a rebuilt one, because the semantics and keyboard
behaviour are already sewt up. But, it is still important to consider that built-ins still differ across engines, and some also resisted styling that teams found a workaround for design reasons and lost the
accessibility work by accident. Using native elements doesn't guarantee accessible content as well, it takes manual testing and the context in which the component is used.

## Container queries for responsiveness

I really liked the talk from Ahmad Shadeed, who presented us some use cases about container queries. Container queries consider the available space of the component, rather then broadly looking for the viewport. For example, a card component in a sidebar
and the same instance in the main content can share the same component with two different layouts.

For a design system, this is huge. Since it creates a lot of opportunities with fewer variants. Initially, that case would result in a variant per context, which multiplies the library, and don't even consider different viewport breakpoints.

With the new approach, you can just describe the range of the component how it looks like within a certain width. Such as at what width the label moves above the textfiled or at what width the columns collapse. This means display logic stays within the component and not with the page.

You can also check out the [interactive guide to CSS container queries](https://ishadeed.com/article/css-container-query-guide/) from Ahmad.
