---
title: Symmetry Constraints in Parametric CAD
date: 2024-11-11
course: AAE2101 / IC2105
courseName: Engineering Communication and Fundamentals
subtitle: Parametric Modelling of a Robot Arm Base
summary: To examine how geometric constraints preserve symmetry, I modelled a robot arm base in SOLIDWORKS. Mirroring a cut about the centre plane allowed a single dimension to control the offsets of both features.
homeSummary: Completed an industrial component modelling exercise using SOLIDWORKS.
tags: SOLIDWORKS, Parametric modelling, Geometric constraints
---

## Design objective

The robot arm base required two cuts of equal dimensions on opposite sides of a centre plane. Independent dimension values would establish the initial geometry but would also require coordinated changes during subsequent revisions.

## Parametric construction

I defined one cut in SOLIDWORKS and mirrored the feature about the centre plane. The source feature determines the profile and depth. The reference plane determines the position and orientation of its counterpart.

## Verification criterion

A dimensional check can establish whether the intended symmetry persists after a design change. For corresponding points on the two profiles, the signed distances to the reference plane should sum to zero. This criterion can be evaluated after changing the offset and rebuilding the part.
