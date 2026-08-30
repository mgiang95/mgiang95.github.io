---
title: "App Concept: Cookflow"
subtitle: Journey towards a component library and high-fidelity interactive prototype from scratch
description: >-
  The app is designed to host cooking sessions. The focus is on the
  process from initial sketches to an interactive high-fidelity prototype,
  including the development of a comprehensive component library.
summary: >-
  Where the design system work started. A borrowing and renting app built as a
  student project, and the first component library I set up from nothing instead
  of inheriting. What it taught me about early component complexity came back
  years later in production work.
period: "2021"
role: Student
client: University project
keywords:
  - Component Library
  - Prototyping
  - User Flow Mapping
heroImage: ../../assets/projects/cookflow/Cookflow-hero.jpg
featured: true
order: 4
foreword: >-
  You might be wondering why a university project sits this high on the list. In
  the jobs before it, a component library was always already there and my part
  was to work inside it. Cookflow was the first time I had to build one from
  nothing, which is where the process behind design systems became visible to me.
---

## About Cookflow

My idea for this project was a borrowing and renting app. Along this concept, I also had to build a component library from scratch. The platform allowed users to host cooking sessions and split the cost of ingredients to fight food waste. This concept, named _Cookflow_, introduced users to new recipes and cooking techniques among the community.

![A phone showing the Cookflow launch screen: the script logo with a strawberry, on a dark background patterned with hand-drawn food icons](../../assets/projects/cookflow/Cookflow-app.jpg)
_Cookflow is an app concept designed to host cooking sessions_

## Deliverables

The task involved several key deliverables:

- Flow map: An overview of the whole app outlining main features.
- Low-fidelity prototype: Outline of the application with focus on structure and a first
  idea of the interface.
- Interactive high-fidelity prototype: A showcase of the mainfeatures with a visually polished vertical prototype.

![Five screens of the cancel-reservation flow: session detail, cancel dialogue, message to the host, confirmation prompt and back to the session list](../../assets/projects/cookflow/Cookflow-vertical_prototype.jpg)
_The vertical prototype showcases the main features in a detailed, visually polished design_

## Low-fidelity wireframes and component library

In this phase, I created a component
library using Adobe XD's linked file system. This approach allowed for quick
updates to core UI elements across different screens and design files.

Building a modular system is time-saving when there is a plentiful amount of
repetitive elements and screens involved. Issues came up, especially in the beginning when the speed of
developing variations was affected.

![A reservation screen next to the four library components it is assembled from (card header, circle button, multi-line text field and button), each with its library number](../../assets/projects/cookflow/Cookflow-lowfi.jpg)
_Creating a reusable component library early introduced challenges in composition, slowing down design variations_

## Transition to high-fidelity wireframes

After the setup, I moved on with high-fidelity wireframes.
This involved refining visual elements like font sizes, color schemes, and hierarchy. Using
nested components ensured consistent assets across screens to systematize
properties like padding and margins.

![The text field component in the Adobe XD library: four types and thirteen states from empty to error, named by library position, component, type and state](../../assets/projects/cookflow/Cookflow-component_library.jpg)
_The layered structure of components increased file size and slowed down the design process_

While nested components streamlined iterations, they introduced complexity and
performance issues, slowing the design process due to increased file size and
layer count. The layered structure of these components ultimately slowed down
the design process, revealing the trade-off between flexibility and
efficiency.

![The Adobe XD prototype canvas: screens of the log-in, discovery and session areas wired together by hundreds of interaction paths, numbered by area, screen and state](../../assets/projects/cookflow/Cookflow-flow_map.jpg)
_Flow map showing the connected screens and interaction paths of the prototype._

For the design language, I focused on creating a consistent visual hierarchy throughout the screens. Adjusting font sizes, colours, and the hierarchy between UI-elements were part of this process. Working through these details helped me understand how changes to individual components affected the overall structure of the interface. I used these observations to make further adjustments throughout the design process.

I als drew inspiration from
[Google Material Design](https://m2.material.io/design/environment/elevation.html#elevation-in-material-design),
to create a system that used z-index elevation levels paired with a fine-tuned
color gradient in order to better reflect layer hierarchy.

![Cookflow screens exploded into stacked layers floating above a phone, each layer set off from the one below by a darker surface](../../assets/projects/cookflow/Cookflow-elevation.jpg)
_Misaligned hierarchies were resolved by implementing an elevation system inspired by Google Material Design, using z-index levels and gradient adjustments_

## Outcome

Setting up a design system from scratch is time-consuming, but it also proved to be valuable in later stages. Even thougj, technical challenges with Adobe XD, the modular system allowed me to address changes and future additions in a flexible and scalable way.

![Around twenty finished Cookflow screens tiled on a red ground: session list, recipe detail, chat, discovery, profile and payment methods](../../assets/projects/cookflow/Cookflow-hifi-mosaic.jpg)
_The modular system allowed for flexibility and scalability across different screens_

## Lessons learned

Coming from a background in Photoshop for UI design (yes, that was a thing if
you design for fixed hardware display layouts), this required a shift in my
design approach:

- Avoid early complexity in component composition in order to focus on
  variations in design exploration.
- Setting up a solid foundation for font sizes and color schemes early in the
  process is important to transition from low-fidelity to high-fidelity
  screens.

The first of those came back years later in production work.
[The cost of base components in long forms](/notes/base-components-layer-count)
is the same observation made again, in a B2B design system where the layer count
had a measurable price.
