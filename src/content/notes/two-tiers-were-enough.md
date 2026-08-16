---
title: "Two token tiers were enough"
description: "Three tiers are the accepted answer, and this site uses them. In a client project I stopped at two, and the workshop went better for it."
date: 2026-08-16
---

The three-tier model is the accepted answer for token architecture: primitives
hold raw values, semantic tokens give them meaning, component tokens bind that
meaning to one component. Louis Ourache has written the clearest argument for
it, and this site is built exactly that way.

In a client project I stopped at two.

## What happened

The team was three designers and four developers, with one product and no
plans for a second. We started with the full three tiers because that is what
the literature says. Two weeks in, the component tier had roughly one entry
per component and every entry did the same thing: point at the semantic token
directly above it, unchanged.

`button.background` referenced `surface.accent`. `card.background`
referenced `surface.raised`. Nothing was gained in between. The tier existed
because a diagram said it should.

We dropped it. Components consumed semantic tokens directly, and the token
count fell by about a third.

## Why it worked there

The component tier earns its place when a component needs to diverge from its
semantic meaning without dragging everything else along, or when several
products share the semantic layer and each needs its own component values.
Neither was true. One product, one team, and no component had ever needed a
value the semantic layer could not give it.

I would not do the same here. This site keeps all three tiers, because the
whole point is that the primitives and semantics stay project-agnostic and
could be lifted into a package later. That is a different goal, and it needs
the separation.

## The part I did not expect

The real gain was the workshop.

I had an hour to explain the system to people who had never worked with
tokens. With three tiers I spent most of it on the architecture: what each
tier is for, why you may not skip one, how aliasing works. People followed
along and then asked, reasonably, why they could not just write the colour.

With two tiers the explanation was two sentences. Primitives are the values
we own. Semantic tokens say what a value is for, and that is the one you use.
The rest of the hour went to the part that actually matters, which is when to
add a token and when to reuse one.

That shifted how I introduce systems now. The architecture is not the lesson.
People need to make a decision the same afternoon, and every tier between them
and that decision costs explaining time that has to come from somewhere.

## What I am unsure about

The obvious risk is that the third tier gets needed later and retrofitting it
is worse than having it from the start. I have not had to find out. The
project is still running on two tiers, but it has also not grown a second
product, which is exactly the condition that would break the decision.

So this is not advice to drop a tier. It is one case where the accepted answer
was more system than the situation had, and where saying so out loud made the
teaching easier.
