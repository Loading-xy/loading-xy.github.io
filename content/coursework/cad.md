---
title: Parametric CAD for a robot arm base
date: 2024
course: AAE2101 / IC2105
summary: I modelled a robot arm base in SOLIDWORKS. The sketch shows how mirroring a cut keeps the two sides aligned when a dimension changes.
tags: SOLIDWORKS, Engineering drawing, 3D modelling
keywords: TM8060 Industrial Centre Computer Aided Design Fundamental machining fillet chamfer shell
context: Engineering Communication and Fundamentals
subtitle: Industrial Centre · TM8060 · Computer Aided Design Fundamental
---

The challenge in modelling a robot arm base is deciding which dimensions should change together. A mirrored pair of cuts is a simple way to see the difference between drawing a shape and encoding its design intent.

## Building the part in SOLIDWORKS

I worked on the base component of a robot arm in the Industrial Centre’s CAD module. The starting point was a dimensioned sketch. I used the centre of the base as a reference for the profile and located repeated features relative to it.

<!-- figure: cad -->

*Sketch study of a mirror relation. The schematic illustrates the modelling principle and omits manufacturing dimensions.*

## Decisions in the feature tree

### Sketch and extrusion

The sketch controls the footprint. An extrusion sets the thickness independently, so a thickness change leaves the plan view intact.

### Cut and mirror

Defining one cut and mirroring the feature keeps the paired profiles linked. Moving the original changes both offsets from the centre plane.

### Edge and wall details

The exercises covered fillets, chamfers and shells. A fillet introduces a radius, a chamfer removes a straight bevel, and a shell controls wall thickness. Each needs a different dimensional check.

## Checking a revision

After a change, I can check the spacing in the top view and the wall thickness in section. SOLIDWORKS mass properties provide another check through the volume and centre of mass. A mass estimate also needs an assigned material density.

The scope of this exercise was part modelling. The complete robot arm served as the context for the component.

---

PolyU · Aviation Engineering · 2024/25 Programme Requirement Document  
[AAE2101 / IC2105 · B-125](https://www.polyu.edu.hk/aae/-/media/department/aae/programme/ae-scheme/ae-scheme-prd-2024-25_20240905.pdf#page=198) · [TM8060 · B-126](https://www.polyu.edu.hk/aae/-/media/department/aae/programme/ae-scheme/ae-scheme-prd-2024-25_20240905.pdf#page=199) · [SOLIDWORKS · B-130](https://www.polyu.edu.hk/aae/-/media/department/aae/programme/ae-scheme/ae-scheme-prd-2024-25_20240905.pdf#page=203)
