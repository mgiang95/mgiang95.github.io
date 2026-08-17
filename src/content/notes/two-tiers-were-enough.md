---
title: "Two tiers, because the framework already had the third"
description: "I went into a workshop expecting to teach three token tiers and recommended two. Bootstrap already owned the component layer, and what the company actually lacked was a name for the two tiers it already had."
date: 2025-06-29
---

Two articles got me here, and the order mattered.

Alice Packard's
[Organize your variables in 3 levels of collections](https://www.alicepackarddesign.com/blog/organize-your-variables-in-3-levels-of-collections)
is what made the model click. Primitives, semantics, components, explained with
metaphors clear enough that I could pass them on the same day. I had read about
token tiers before and understood the diagram without understanding the point.

Then
[Are we too pedantic with semantic?](https://medium.com/@disco_lu/are-we-too-pedantic-with-semantic-2de7d90b6be9)
by Luis Ouirach did the opposite job. It made clear that the model is a tool
and not a rulebook, and that following all three tiers when a project does not
need them is its own kind of sloppiness. That turned out to matter more than
the first article.

## The project

A client with one product, three designers and two development teams of five
each. The front end runs on Bootstrap.

I ran a workshop to introduce token architecture. Going in, I expected to teach
three tiers and set up three collections in Figma. I recommended two.

## The third tier was already there

Bootstrap ships its own component layer. Its buttons, forms and cards already
carry variables that bind meaning to a component, and the developers were
working with them every day. A component tier in Figma would have produced a
second, parallel component layer, one that had to be kept in sync with
something that already existed and was not ours to change.

So the recommendation was primitives and semantics in Figma, and the framework
keeps the component tier. Two collections instead of three, and the third one
does not go missing. It just lives where it was already maintained.

## What was actually missing

The more useful finding was not what we left out. It was that the first two
tiers already existed at the company, without names.

They had a brand palette, and they had rules about which colour meant what:
this blue for primary actions, this grey for disabled, this red for
destructive. Nobody called that a semantic layer. It lived in a slide deck and
in the heads of two designers, and every product re-derived it slightly
differently.

Giving that structure a name was most of the value of the workshop. Not "here
is a new architecture" but "the thing you already do has a shape, and here is
what it is called". People argue much less about a name for their own practice
than about an imported model.

Branding made it concrete. Several products, one brand: primitives hold the
brand values, semantics say what a value is for, and a new product gets a new
mapping rather than a new palette. That is the case where the separation earns
its keep, and it is the reason both tiers had to stay.

## The naming had to match the code

We only had the Figma side. Changing the codebase was out of scope for that
phase, and I had no influence on it.

That made naming the one thing we could not be casual about. A developer opens
dev mode in Figma and sees the variable name attached to a layer. If that name
does not exist in the code, the token layer has created work instead of
removing it, and the inspector turns into a source of confusion rather than a
handover.

So the names came from what the code already used, rather than being invented
in Figma and pushed outward. Where Bootstrap had a name, we took it. Where it
did not, we picked something that could be adopted later without a rename. The
relationships between tokens were mirrored too, so an alias chain in Figma
matched the one a developer would expect to find.

None of that is interesting work, and it is the part I would repeat first.

## What I am unsure about

The obvious risk is the missing tier being needed later. If the team builds
something Bootstrap's component values cannot serve, someone has to add the
layer, and retrofitting is harder than starting with it.

I also do not know whether the decision survived the phase after mine. It was
right for a Figma-only scope with a framework underneath, and both of those
conditions can change.

What I took from it is smaller than a rule about tiers. Count the layers that
already exist before adding one. In that project the framework owned a
component layer and the company owned two tiers it could not name, so the work
was naming and aligning rather than building.
