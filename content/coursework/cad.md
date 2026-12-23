---
title: Keeping a robot arm base symmetric in SOLIDWORKS
course: AAE2101 / IC2105
date: 2024-11-11
summary: I mirrored a cut across the centre plane so the two sides of a robot arm base stayed aligned when dimensions changed.
tags: CAD, SOLIDWORKS, Parametric modelling
keywords: Industrial Centre engineering drawing symmetric features 3D modelling
---

## The design constraint

The two cuts on the robot arm base needed to remain symmetric about the centre plane. Giving both features the same dimensions would describe the initial shape, but a later change to one cut could leave the other unchanged.

## A single feature to edit

I modelled one cut and mirrored the feature across the centre plane. The original cut controls the shape, and the mirror plane controls the relationship between the two sides.

## A useful check

When editing this kind of model, change the offset of the original cut, rebuild the part and compare the distances from each cut to the centre plane. Equal distances on opposite sides are a more useful check than a visual comparison from one angle.
