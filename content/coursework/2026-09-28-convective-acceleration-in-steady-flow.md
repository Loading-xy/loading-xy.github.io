---
title: Governing Equations of Fluid Mechanics
date: 2026-09-28
course: AAE3008
courseName: Fundamental Thermal-fluid Science
summary: Studied the continuity, momentum and energy equations, including fundamental derivations for incompressible flow.
homeSummary: Studied the fundamental governing equations of incompressible fluid flow.
tags: Fluid mechanics, Continuity, Navier–Stokes equations, Energy equation
---

## 1. Continuity equation

Conservation of mass gives the general continuity equation. For incompressible flow, it reduces to a divergence-free velocity field.

<div class="nav-equation"><math display="block"><mfrac><mrow><mo>∂</mo><mi>ρ</mi></mrow><mrow><mo>∂</mo><mi>t</mi></mrow></mfrac><mo>+</mo><mi>∇</mi><mo>·</mo><mrow><mo>(</mo><mi>ρ</mi><mi mathvariant="bold">u</mi><mo>)</mo></mrow><mo>=</mo><mn>0</mn></math></div>

<div class="nav-equation"><math display="block"><mi>∇</mi><mo>·</mo><mi mathvariant="bold">u</mi><mo>=</mo><mn>0</mn></math></div>

## 2. Material derivative

The acceleration of a fluid particle consists of local and convective acceleration.

<div class="nav-equation"><math display="block"><mfrac><mrow><mi>D</mi><mi mathvariant="bold">u</mi></mrow><mrow><mi>D</mi><mi>t</mi></mrow></mfrac><mo>=</mo><mfrac><mrow><mo>∂</mo><mi mathvariant="bold">u</mi></mrow><mrow><mo>∂</mo><mi>t</mi></mrow></mfrac><mo>+</mo><mrow><mo>(</mo><mi mathvariant="bold">u</mi><mo>·</mo><mi>∇</mi><mo>)</mo></mrow><mi mathvariant="bold">u</mi></math></div>

## 3. Navier–Stokes equations

For an incompressible Newtonian fluid with constant dynamic viscosity, conservation of momentum gives

<div class="nav-equation"><math display="block"><mi>ρ</mi><mrow><mo>(</mo><mfrac><mrow><mo>∂</mo><mi mathvariant="bold">u</mi></mrow><mrow><mo>∂</mo><mi>t</mi></mrow></mfrac><mo>+</mo><mrow><mo>(</mo><mi mathvariant="bold">u</mi><mo>·</mo><mi>∇</mi><mo>)</mo></mrow><mi mathvariant="bold">u</mi><mo>)</mo></mrow><mo>=</mo><mo>−</mo><mi>∇</mi><mi>p</mi><mo>+</mo><mi>μ</mi><msup><mi>∇</mi><mn>2</mn></msup><mi mathvariant="bold">u</mi><mo>+</mo><mi>ρ</mi><mi mathvariant="bold">g</mi></math></div>

Neglecting the viscous term gives the Euler equation.

## 4. Bernoulli equation

For steady, incompressible, inviscid flow along a streamline under gravity, the Euler equation integrates to Bernoulli's equation.

<div class="nav-equation"><math display="block"><mfrac><mi>p</mi><mi>ρ</mi></mfrac><mo>+</mo><mfrac><msup><mi>V</mi><mn>2</mn></msup><mn>2</mn></mfrac><mo>+</mo><mi>g</mi><mi>z</mi><mo>=</mo><mtext>constant</mtext></math></div>

## 5. Thermal energy equation

For an incompressible fluid with constant properties and negligible viscous dissipation, the temperature equation is

<div class="nav-equation"><math display="block"><mi>ρ</mi><msub><mi>c</mi><mi>p</mi></msub><mrow><mo>(</mo><mfrac><mrow><mo>∂</mo><mi>T</mi></mrow><mrow><mo>∂</mo><mi>t</mi></mrow></mfrac><mo>+</mo><mi mathvariant="bold">u</mi><mo>·</mo><mi>∇</mi><mi>T</mi><mo>)</mo></mrow><mo>=</mo><mi>k</mi><msup><mi>∇</mi><mn>2</mn></msup><mi>T</mi><mo>+</mo><msub><mi>q</mi><mi>v</mi></msub></math></div>

Here, qᵥ is the volumetric heat source.
