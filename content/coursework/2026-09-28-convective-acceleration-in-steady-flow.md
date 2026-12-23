---
title: Convective Acceleration in Steady Flow
date: 2026-09-28
course: AAE3008
courseName: Fundamental Thermal-fluid Science
summary: I applied the chain rule to decompose fluid acceleration into local and convective terms. Using mass conservation in a converging duct, I showed why particles accelerate even when the velocity at each fixed point remains constant in time.
tags: Fluid mechanics, Material derivative, Navier–Stokes equations
---

## Local and material rates of change

A fixed probe in a steady velocity field records a constant velocity at its location. A fluid particle traversing that field may encounter a spatial gradient in velocity. The material derivative accounts for both effects.

For the streamwise velocity component u in Cartesian coordinates, the chain rule gives

**Du/Dt = ∂u/∂t + u ∂u/∂x + v ∂u/∂y + w ∂u/∂z.**

The first term represents local acceleration. The remaining terms represent convective acceleration along the particle trajectory.

## Application to a converging duct

For steady incompressible flow through an impermeable duct, continuity requires a constant volumetric flow rate Q. In a quasi-one-dimensional model, the section-averaged speed U and cross-sectional area A satisfy U = Q/A. Differentiating with respect to the axial coordinate x gives

**dU/dx = −(Q/A²) dA/dx.**

In a converging section, dA/dx < 0. For positive Q, the convective acceleration U dU/dx is therefore positive even though ∂U/∂t = 0.

## Implication for the momentum balance

Steadiness eliminates the local time derivative. Incompressibility imposes the separate constraint ∇·**u** = 0. Neither condition alone eliminates the convective term (**u**·∇)**u** from the Navier–Stokes equations.
