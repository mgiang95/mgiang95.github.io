---
title: "App Concept: Cookflow"
subtitle: Journey towards a component library and high-fidelity interactive prototype from scratch
description: >-
  The app is designed to host cooking sessions. The focus is on the
  process from initial sketches to an interactive high-fidelity prototype,
  including the development of a comprehensive component library.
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
  You might be wondering why I prioritized a university project so high on the
  list. The reason is that this project introduced me to the foundational work
  of component-based systems. Although I had previously worked with and
  maintained such libraries, I had never built one from scratch. This was a
  milestone on my journey that laid the groundwork and helped me understand
  that design is a fundamental process, and not just a superficial topic.
---

## About Cookflow

The aim of this project was to design a borrowing and renting app concept and
build a component library from scratch. I envisioned a platform where users
could host cooking sessions, splitting the cost of ingredients to fight food
waste. This concept, named _Cookflow_, introduced users to new recipes and cooking techniques among the community.

![Cookflow app mockup](../../assets/projects/cookflow/Cookflow-app.jpg)
_Cookflow is an app concept designed to host cooking sessions_

## Deliverables

To conceptualize and visualize the concept, there were several key
deliverables:

- Flow map: Provide a high-level overview of the entire app outlining the
  main features.
- Low-fidelity prototype: Basic designs focusing on structure, offering an
  idea of the interface.
- Interactive high-fidelity prototype: A vertical prototype expanding on
  the main features, showcasing full functionality in a detailed, visually
  polished design.

![Vertical prototype](../../assets/projects/cookflow/Cookflow-vertical_prototype.jpg)
_The vertical prototype showcases the main features in a detailed, visually polished design_

## Low-fidelity wireframes and component library setup

During low-fidelity prototyping, I decided to create a component
library using Adobe XD's linked file system. This approach allowed for quick
updates to core UI elements across different screens and design files.

Building a modular system is time-saving when there is a plentiful amount of
repetitive elements and screens involved. However, depending on the fidelity
it also brought challenges, especially in the beginning when the speed of
developing variations was affected.

![Low-fidelity wireframes](../../assets/projects/cookflow/Cookflow-lowfi.jpg)
_Creating a reusable component library early introduced challenges in composition, slowing down design variations_

## Transition to high-fidelity wireframes

With the basic structure in place, I moved to high-fidelity wireframes,
refining visual elements like font sizes, color schemes, and hierarchy. Using
nested components ensured consistent assets across screens to systematize
properties like padding and margins.

![Component creation](../../assets/projects/cookflow/Cookflow-component_library.jpg)
_The layered structure of components increased file size and slowed down the design process_

While nested components streamlined iterations, they introduced complexity and
performance issues, slowing the design process due to increased file size and
layer count. The layered structure of these components ultimately slowed down
the design process, revealing the trade-off between flexibility and
efficiency.

![A flow map of an Adobe XD prototype showing connected screens and interaction paths across log-in, discovery, and session areas.](../../assets/projects/cookflow/Cookflow-flow_map.jpg)
_Flow map showing the connected screens and interaction paths of the prototype._

As I refined the design language, I focused on creating a consistent visual hierarchy throughout the screens. This involved adjusting font sizes, colours, and the hierarchy between elements such as list items, cards, and overlays. Working through these details helped me understand how changes to individual components affected the overall structure of the UI. I used these observations to make further adjustments throughout the design process.

I als drew inspiration from
[Google Material Design](https://m2.material.io/design/environment/elevation.html#elevation-in-material-design),
to create a system that used z-index elevation levels paired with a fine-tuned
color gradient in order to better reflect layer hierarchy.

![Elevation system](../../assets/projects/cookflow/Cookflow-elevation.jpg)
_Misaligned hierarchies were resolved by implementing an elevation system inspired by Google Material Design, using z-index levels and gradient adjustments_

## Outcome

This project taught me valuable lessons about the importance of structured
design processes. Setting up a design system from scratch, while
time-consuming, proved to be extremely beneficial during later stages of the
project. Despite technical challenges with Adobe XD, the modular system I
created retrospectively allowed for flexibility and scalability, laying the
methodical groundwork for future design projects.

![High-fidelity mosaic](../../assets/projects/cookflow/Cookflow-hifi-mosaic.jpg)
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
