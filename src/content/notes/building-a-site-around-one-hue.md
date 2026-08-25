---
title: "Building a site around a single hue"
description: "OKLCH holds lightness steady while the hue turns, which is what makes a runtime hue slider workable. It does not make the contrast safe, so the build proves that separately."
date: 2026-08-16
draft: true
aiAssisted: true
---

Every colour on this site comes from one number. There is a `--hue` custom
property on the root element, the slider in the header writes to it, and every
surface, text colour and border follows. I picked the approach up from talks
and write-ups around CSS Day 2023, where the new colour spaces were the theme
of the year, and it took me a while to understand why HSL could not do the
same job.

## Lightness in HSL is a coordinate, not a perception

`hsl(60 100% 50%)` and `hsl(240 100% 50%)` claim the same lightness. One is a
yellow that hurts to look at, the other a blue deep enough to carry white
text. Turn the hue and the perceived brightness moves with it, so a colour
ladder built on HSL has to be corrected by hand at every hue. That is fine for
a fixed palette and impossible for a slider.

OKLCH separates the three properly. `L` is perceptual lightness, `C` is
chroma, `H` is the hue angle. Hold `L` and `C`, turn `H`, and the colours stay
about as light as each other.

## What that buys

The primitives are a fixed ladder. Every step has a set lightness and chroma,
and the hue is the same variable everywhere:

```css
--color-accent-600: oklch(0.525 0.13 var(--hue));
--color-neutral-200: oklch(0.92 0.008 var(--hue));
```

Nothing else in the system knows about hue. Semantic tokens point at ladder
steps, components point at semantic tokens, and the slider writes one number
that the whole page inherits. No JavaScript recalculates anything, because
custom properties already do that work.

Light and dark run on the same ladder. The two themes are not two palettes,
they are two mappings: the semantic tokens point at different rungs, and the
rungs themselves never change. Adding a theme means writing a mapping, not
picking colours again.

## The part I had wrong

Perceptual lightness is not WCAG luminance.

WCAG contrast is computed from sRGB relative luminance, which weights the red,
green and blue channels its own way. Oklab lightness is a different model.
Two colours with the same `L` can land at different contrast ratios, and the
gap grows with chroma. Colours that fall outside the sRGB gamut get mapped
back into it, which moves them again.

So "same L, therefore same contrast" is not true, and I assumed it was for
longer than I would like to admit. The fix was not to drop the approach but to
stop trusting it. The build now walks all 360 hues, computes the real contrast
for every text and surface pair, and fails if one drops below its threshold.
That check found pairs I would never have caught by eye, because I would never
have thought to look at hue 47.

## What I would tell someone starting

Use OKLCH for the ladder. It is the reason a single-variable colour system is
workable at all, and browser support stopped being the obstacle a while ago.

Then verify the result instead of trusting the model. A perceptual colour
space makes colours behave predictably to the eye. It does not make them pass
an accessibility threshold. Those are two different claims, and only one of
them can be checked automatically.
