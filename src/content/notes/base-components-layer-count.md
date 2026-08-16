---
title: "What base components cost in a long form"
description: "Coming from Adobe XD I made every form field a base component. With 40 fields and 8 variants each, the layer count grows faster than the form does."
date: 2026-08-16
---

B2B software runs on forms. The screens I work on carry around 40 fields at
once: text inputs, selects, date pickers, checkboxes, each with a label, a
helper line and an error state.

When I moved from Adobe XD to Figma I brought a habit with me. In XD I built
one base element and reused it everywhere, because that was how you kept
states consistent. Figma has a stronger version of the same idea: a base
component holds every element, and variants are built by toggling layers and
swapping properties. Change the base once and every instance follows.

It works. The problem is what each instance carries.

## Hidden layers are still layers

A base component holds the union of everything its variants need. If a field
has eight variants, the base holds the layers for all eight, and every
instance carries all of them whether they are visible or not. Hidden layers
still sit in the file, they are still traversed when the canvas renders, and
they still show up when a plugin walks the tree.

On a screen with 40 fields that is 40 instances, each carrying eight
variants' worth of structure. The form shows 40 fields and weighs closer to 320.

It gets worse with nesting. If the field base is built from a label base and
an input base, and those carry their own variants, the multiplication happens
again at each level. Two or three levels deep is normal in a design system,
and that is where the file stops being pleasant to open.

## What I changed

I stopped treating the base component as the default. Now I ask whether the
variants are variants of one thing, or separate things that happen to look
similar. A text input and a date picker share a label and a border. That does
not make them one component.

Three rules came out of it:

- **Fewer variants per component.** If two variants never appear in the same
  context, they can be two components.
- **Boolean properties where the change is one layer.** A required marker or
  a disabled state does not need its own variant.
- **Swappable instances instead of pre-built states.** One error line that
  gets swapped in, rather than eight hidden ones waiting.

The file got noticeably lighter, and the components got easier to explain to
people who had to use them. That second part surprised me more than the
first. A component with eight variants needs a decision table. A component
with two properties does not.

## Where this does not hold

The trade is real. Separate components mean a change has to be made in more
than one place, which is exactly what the base component pattern was built to
prevent. I moved maintenance effort out of the file and into the process, and
I am not sure that is right for every team. With two designers and a shared
review it works. With ten designers and no review, more components probably
just means more drift.

I also have no number for where the line sits. I noticed this because the
file got slow, not because I measured anything, and "it got slow" is not a
threshold anyone can plan against. If you have actually profiled where layer
count starts to hurt, I would like to read it.

What I take from it is smaller than a rule. A base component moves work from
the person maintaining the library to every file that uses it, and that cost
is invisible until a screen has 40 of them.
