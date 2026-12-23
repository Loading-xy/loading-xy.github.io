---
title: Symmetry Constraints in Parametric CAD
date: 2024-11-11
course: AAE2101 / IC2105
summary: A mirrored cut preserves symmetry in a robot arm base when the dimensions of the source feature change.
tags: SOLIDWORKS, Parametric modelling, Geometric constraints
---

## Design objective

The robot arm base required two cuts of equal dimensions on opposite sides of a centre plane. Independent dimension values would establish the initial geometry but would also require coordinated changes during subsequent revisions.

## Parametric construction

I defined one cut in SOLIDWORKS and mirrored the feature about the centre plane. The source feature determines the profile and depth. The reference plane determines the position and orientation of its counterpart.

## Verification criterion

A dimensional check can establish whether the intended symmetry persists after a design change. For corresponding points on the two profiles, the signed distances to the reference plane should sum to zero. This criterion can be evaluated after changing the offset and rebuilding the part.
