---
title: "Fewer breakpoints, less JavaScript"
description: "Notes from CSS Day in Amsterdam. Two things changed how I spec responsive UI: components can ask about their container instead of the viewport, and a lot of interaction no longer needs a script."
date: 2025-06-13
---

I spent a few days at CSS Day in Amsterdam. One theme ran through most of the
talks: behaviour that used to need JavaScript is moving into the platform, and
the layout model is shifting away from viewport breakpoints.

## Interaction without a script

`<dialog>` with `showModal()` brings the focus trap, the backdrop and an inert
background. The `popover` attribute gives light dismiss and top-layer placement
without a positioning library. `<details>` has always handled disclosure.
Anchor positioning removes most of what Popper and Floating UI were doing.

The gain is not shorter code. The behaviour comes from the browser, so keyboard
handling, focus order and the accessibility tree are somebody else's problem,
and that somebody tested against more assistive technology than I will.

This site leans on it. The disclosures are `<details>` and the filter on the
about page is radio inputs plus `:has()`, both with no JavaScript at all. The
theme panel does ship a script, but it sits in a native popover, so none of
that script is spent on positioning or dismissal.

## Built-in is not automatically accessible

The accessibility talks were more careful than the headline suggests. A native
element usually beats a rebuilt one, because the semantics and keyboard
behaviour are already right. It does not follow that reaching for one settles
the question. Built-ins still differ across engines, and some resisted styling
for so long that teams rebuilt them for design reasons and lost the
accessibility work by accident. Platform element first, then verify.

## Container queries change the spec, not just the CSS

This is the part I underestimated. A container query lets a component ask about
the space it was given rather than the size of the window. A card in a sidebar
and the same card in a main column can be one component with two layouts, and
the component never learns where it is.

For a design system that removes a category of coupling. The alternatives were
a variant per context, which multiplies the library, or a viewport breakpoint,
which is a guess about where the component will sit.

It also changes what I hand over. Instead of three viewport widths I describe
the range a component has to survive: at what width the label moves above the
field, at what width the columns collapse. That is a property of the component,
answerable without knowing the page.

`:has()` does the same for state. Styling a field wrapper based on the input
inside it used to need a class toggled by script. Now the relationship sits in
the stylesheet, where it belongs.

## What I changed

Component specs no longer carry breakpoints. They describe container ranges,
and the page decides how much space a component gets. Anchor positioning and
`@starting-style` are next, in both cases to retire a small script I am
currently keeping alive for no good reason.
