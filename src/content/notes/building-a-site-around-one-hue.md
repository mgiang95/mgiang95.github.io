---
title: "Building a site around a single hue"
description: "How the hue slider on this site works: one color scale in OKLCH, three layers of tokens and a contrast check for every hue."
date: 2026-08-16
draft: false
hero:
  image: ../../assets/notes/one_hue.jpg
  alt: >-
    One hue to change them all. The same color scale from light to dark at hue
    20, 130 and 220: only the hue changes, the lightness steps stay the same.
aiAssisted: true
---

You can change the color of this website with the hue slider on the menubar. I wanted to try out a dynamic tokenized CSS structure to design a new palette for each hue while keeping the text readable.

## Why I use OKLCH instead of HSL

In the HSL color model, yellow and blue can both have the same lightness value, but the yellow looks much brighter. If you only change the hue, the brightness changes as well. However in OKLCH, colors with the same lightness value also look about equally light.

The inspiration came from Matthias Ott and his talk [Web Design Engineering With the New CSS](https://www.youtube.com/watch?v=su6WA0kUUJE) at CSS Day 2024 in Amsterdam. He treats CSS as a design material, and color palettes in OKLCH are one part of it.

## One scale from light to dark

I built the color scales with 11 steps from 50 to 950, similar to the scales in Tailwind or Radix. The low numbers mean light colors and high numbers are darker. There is also a gray scale with a small tint of the same hue.

```css
--color-accent-100: oklch(0.94 0.03 var(--hue));
--color-accent-600: oklch(0.525 0.13 var(--hue));
```

Lightness and chroma are fixed for each step. Basically the slider on the menubar above only changes `--hue`, and the browser updates it with a JavaScript listener dynamically for every connected color.

## Components don't know the color

A button doesn't know that it is blue. It only knows that it uses the color for interactive elements. There are three layers of tokens for that. Alice Packard explains the idea well in [Organize your variables in 3 levels of collections](https://www.alicepackarddesign.com/blog/organize-your-variables-in-3-levels-of-collections).

```css
/* Primitive: the raw color */
--color-accent-600: oklch(0.525 0.13 var(--hue));

/* Semantic: what the color is for */
--color-interactive-default: var(--color-accent-600);

/* Component: where it is used */
--button-primary-background: var(--color-interactive-default);
```

This also makes dark mode simple: Only the semantic layer changes `--color-interactive-default` which points to step 400 instead of 600 and there are no changes to the button at all.

## Contrast still needs a check

The distance between two steps is a good first hint for contrast which got inspired from [NASA's design system](https://github.com/nasa/hds-core). It builds on the U.S. Web Design System, where this distance is called the [magic number](https://designsystem.digital.gov/design-tokens/color/overview/). On my scale, 600 steps apart is enough for WCAG AA (4.5:1), for example white text on accent 600. For AAA (7:1), it takes 700.

But OKLCH doesn't guarantee these numbers, because WCAG calculates lightness differently. White text on accent 600 has a contrast of 5.8:1 in pink and only 5.1:1 in green, even though the lightness value is the same.
Before the site gets published, a hook goes through the hue values from 0 to 359 and calculates the contrast for each combination (light and dark). Normal text needs at least 4.5:1, strong borders need 3:1. If a single combination fails at a single hue, the site doesn't get published.

You can see the result on the [system page](/system). Move the hue slider there and it shows the combination with the least contrast value.
