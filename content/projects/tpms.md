---
title: Sheet and Solid TPMS Networks in an Ammonia–Hydrogen Micro-Combustor
date: 2026-10-01
featured: true
context: Independent CFD study · June 2026
summary: I compared eight TPMS configurations in ANSYS Fluent to examine the trade-off between wall radiation and pressure drop.
tags: CFD, ANSYS Fluent, TPMS, Reacting flow, Conjugate heat transfer
keywords: Diamond Gyroid I-WP Primitive ammonia hydrogen NH3 H2 micro-combustor MTPV sheet solid network porosity
---

## Research background

Can a micro-combustor radiate more heat without imposing a large pressure drop? I explored this question by changing the geometry of the insert inside a hydrogen–ammonia micro-combustor.

I started with the planar combustor described by Huang et al. (2026). Their study examined how the arrangement of triply periodic minimal surfaces (TPMS) affects heat transfer. I focused on a different design choice within each topology. A sheet network follows the surface with a thin layer of material. A solid network fills one of the two regions that the surface separates.

I modelled both forms of Diamond, Gyroid, I-WP and Primitive, with an empty combustor as the baseline.

## Computational model and boundary conditions {#method}

I reconstructed the reference geometry in ANSYS Fluent. The reference design places an 8 × 8 × 2 mm insert at the centre of a 20 × 10 × 2 mm chamber with 0.5 mm walls. I coupled heat transfer in the reacting gas to conduction through the insert and combustor walls.

<figure style="margin:1.5rem 0"><img src="../images/tpms/combustor-geometry.webp" alt="Three-dimensional view of the planar micro-combustor with a central TPMS insert visible through the transparent walls" style="display:block;width:100%;height:auto"><figcaption style="margin-top:.5rem;font-size:.9em">Figure 1. The transparent walls show the position of the TPMS insert at the centre of the combustion chamber.</figcaption></figure>

### Numerical settings

| Parameter | Setting |
| --- | --- |
| Software | ANSYS Fluent 2025 R2 |
| Flow solver | Three-dimensional, steady-state, pressure-based |
| Turbulence | SST k–ω |
| Combustion | Species transport with finite-rate chemistry and Eddy Dissipation Concept (EDC) |
| Chemical mechanism | Updated reduced mechanism based on Okafor et al. (2018), 42 species |
| Pressure–velocity coupling | SIMPLE |
| Pressure discretisation | Second order |
| Momentum, energy and species discretisation | Second-order upwind |
| Heat transfer | Conjugate heat transfer with coupled gas–solid interfaces |
| Wall heat loss | External convection and surface radiation |

### Operating conditions and geometry

| Parameter | Setting |
| --- | --- |
| Fuel blend (mole basis) | 15% NH₃ / 85% H₂ |
| Nominal chemical input power | 100 W |
| Nominal equivalence ratio | 1.2 |
| Total inlet mass flow | 2.61595 × 10⁻⁵ kg/s |
| Inlet temperature | 300 K |
| Outlet | Pressure outlet, 0 Pa gauge |
| Operating pressure | 101,325 Pa |
| TPMS porosity | 70% |
| TPMS unit-cell size | 2 mm |
| Combustor wall and TPMS | TC4 titanium alloy |
| External convective coefficient | 10 W/(m²·K) |
| Ambient and radiation reference temperature | 300 K |
| External wall emissivity | 0.72 |

The values above describe the nominal operating point. The balance gas in the archived inlet settings still needs verification. I calculated the mean centreline temperature from 21 samples spaced 1 mm apart. Radiation efficiency measures the fraction of fuel input power emitted as net thermal radiation from the wall.

## Reproducing the reference case {#validation}

Huang et al. measured the outer-wall centreline temperature at 100 W and 110 W. At an equivalence ratio of 1.2 and an 85% H₂ / 15% NH₃ fuel blend, they reported maximum relative errors of 3.31% and 3.20% between their simulations and experiments, respectively (Fig. 3).

I reconstructed the 100 W empty combustor using SST k–ω. The reference study used standard k–ε. My wall temperature peaked about 4 mm from the inlet, compared with roughly 4.8 mm for the published empty-combustor profile (Fig. 5). Both profiles cooled downstream. This comparison checks the position and shape of the peak. An independent experimental error estimate would require matching the measurements point by point.

| Indicator | Reproduced 100 W baseline |
| --- | ---: |
| Mean axial wall centreline temperature | 1134.8 K |
| Peak sampled wall centreline temperature | 1190.5 K |
| Pressure drop | 32.0 Pa |
| Radiation efficiency | 25.8% |

## Mesh sensitivity {#mesh}

I compared the axial temperature profiles of three meshes over the same 20 mm span at 100 W. The table gives approximate temperatures read from the Fluent results.

| Mesh | Cell count | Approx. peak temperature (K) | Approx. mean temperature (K) |
| --- | ---: | ---: | ---: |
| Coarse | 96,359 | 1194 | 1103.7 |
| Intermediate | 274,437 | 1196 | 1143.5 |
| Fine | 372,450 | 1184 | 1105.7 |

The three meshes exhibited good agreement in the main reaction zone, with peak temperature variations of approximately 1%. The mean axial temperatures were approximately 1104 K, 1144 K and 1106 K for the coarse, medium and fine meshes, respectively, with a maximum relative difference of approximately 3.6%. Although some discrepancies remained near the outlet, the temperature predictions were considered sufficiently consistent for the primary objectives of this study.

## Results and discussion {#results}

### Axial wall temperature profiles

<figure style="margin:1.5rem 0"><img src="../images/tpms/sheet-temperature.webp" alt="Wall temperature along the sheet networks and empty combustor at 100 W" style="display:block;width:100%;height:auto"><figcaption style="margin-top:.5rem;font-size:.9em">Figure 2. Outer-wall centreline temperatures for the four sheet networks at 100 W. The dashed line shows the empty combustor.</figcaption></figure>

For the sheet networks, the wall temperature peaked 6–7 mm from the inlet. Diamond and I-WP reached about 1350 K, while Gyroid and Primitive peaked just below 1300 K. Farther downstream, Gyroid cooled more sharply than the other three designs.

<figure style="margin:1.5rem 0"><img src="../images/tpms/solid-temperature.webp" alt="Wall temperature along the solid networks and empty combustor at 100 W" style="display:block;width:100%;height:auto"><figcaption style="margin-top:.5rem;font-size:.9em">Figure 3. Outer-wall centreline temperatures for the four solid networks at 100 W. The dashed line shows the empty combustor.</figcaption></figure>

The green curve in Figure 3 shows how differently the solid Gyroid behaved. Its wall temperature peaked at about 1210 K just 4 mm from the inlet. The other solid networks reached roughly 1300–1340 K near 6–7 mm. By 10 mm, the Gyroid wall had cooled to about 1050 K, roughly 160–180 K below the other three.

One possible explanation is incomplete combustion in the solid Gyroid. High local flow velocities could shorten the time the mixture spends in the reaction zone, allowing some fuel to leave the chamber unburned. This would reduce heat release inside the chamber and help explain the lower wall temperature. Comparing local velocities and outlet H₂ and NH₃ mass flow rates across the four designs would help test this explanation.

### Wall temperature, pressure drop and radiation efficiency

| Topology | Network | Mean wall centreline temperature (K) | Pressure drop (Pa) | Radiation efficiency (%) |
| --- | --- | ---: | ---: | ---: |
| Empty combustor | — | 1134.8 | 32.0 | 25.8 |
| Diamond | Sheet | 1148.2 | 174.7 | 30.5 |
| Diamond | Solid | 1160.6 | 114.2 | 30.9 |
| Gyroid | Sheet | 1087.4 | 145.4 | 24.9 |
| Gyroid | Solid | 1051.6 | 97.8 | 21.5 |
| I-WP | Sheet | 1144.9 | 171.2 | 30.1 |
| I-WP | Solid | 1153.5 | 107.2 | 29.7 |
| Primitive | Sheet | 1132.0 | 149.2 | 28.3 |
| Primitive | Solid | 1160.1 | 118.5 | 30.4 |

Diamond solid had the highest radiation efficiency in these simulations. It raised efficiency from 25.8% to 30.9% relative to the empty combustor, while pressure drop rose from 32.0 to 114.2 Pa. Both Gyroid configurations fell below the empty combustor in radiation efficiency.

### What changed from sheet to solid?

| Topology | Pressure drop reduction | Radiation efficiency change (percentage points) |
| --- | ---: | ---: |
| Diamond | 34.6% | +0.4 |
| Gyroid | 32.7% | −3.4 |
| I-WP | 37.4% | −0.4 |
| Primitive | 20.6% | +2.1 |

Switching to a solid network reduced pressure drop in every pair. Its effect on radiation depended on the topology. Primitive gained 2.1 percentage points, while Gyroid lost 3.4. I-WP showed the largest reduction in pressure drop, with a small change in radiation efficiency.

At this operating point, Diamond solid and I-WP solid illustrate the design trade-off. Diamond solid delivered 1.2 percentage points more radiation efficiency at an additional 7.0 Pa of pressure drop. Further mesh checks would help determine how reliably the simulations distinguish these two designs.

## Further Research and Reflections

The comparison between sheet and solid TPMS networks raised a further question: how can geometric parameters be optimised to balance heat transfer enhancement, combustion completeness and pressure loss?

A potential extension of this study would involve a systematic parametric investigation of porosity, input power and ammonia blending ratio. Particular attention could be given to the interaction between local flow velocity, residence time and chemical reaction rates, especially in configurations exhibiting signs of incomplete combustion.

Another direction would be to develop machine learning surrogate models using CFD-generated datasets to predict thermal and hydraulic performance across a wider design space. Combined with multi-objective optimisation, such models could help identify promising TPMS configurations while reducing the computational cost of repeated numerical simulations.

This project strengthened my interest in understanding the physical mechanisms behind numerical results and motivated me to explore how machine learning can complement conventional CFD in engineering design and optimisation.

## Reference

Huang, Z., Sun, X., Liu, Z., Liu, H., Tu, Y., & Peng, Q. (2026). [Orthogonal design of TPMS configuration for improving heat transfer and radiation power in micro-scale combustor firing binary mixtures of H₂/NH₃/CH₄ fuel](https://doi.org/10.1016/j.applthermaleng.2026.132053). *Applied Thermal Engineering*, 302, 132053.
