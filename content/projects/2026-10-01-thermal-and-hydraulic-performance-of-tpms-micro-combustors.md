---
title: Thermal and Hydraulic Performance of TPMS Micro-Combustors
date: 2026-10-01
featured: true
context: Independent computational study
summary: This study examines how the geometry of triply periodic minimal surface (TPMS) inserts affects radiative heat transfer and pressure loss in an ammonia–hydrogen micro-combustor. Three-dimensional CFD simulations at 100 W compared sheet and solid variants of four topologies against an empty chamber. Across all four paired cases, solid inserts produced lower pressure drops than their sheet counterparts, whereas the effect on radiation efficiency depended on topology. Solid Diamond gave the highest radiation efficiency (30.9% versus 25.8% for the empty chamber), with pressure drop rising from 32.0 to 114.2 Pa.
homeSummary: Compared eight TPMS insert configurations to assess radiative heat transfer and pressure loss in micro-combustors.
tags: CFD, ANSYS Fluent, TPMS, Reacting flow, Conjugate heat transfer
keywords: Diamond Gyroid I-WP Primitive ammonia hydrogen NH3 H2 micro-combustor MTPV sheet solid network porosity
---

## Research question

A micro-combustor intended for thermophotovoltaic radiation must sustain a high outer-wall temperature without imposing excessive flow resistance. Here, I examine how the internal geometry of a porous insert shifts that trade-off at a fixed chemical input power of 100 W.

Following the planar combustor configuration of Huang et al. (2026), I adapted their geometry to compare two representations of four triply periodic minimal surfaces (TPMS): Diamond, Gyroid, I-WP and Primitive, alongside an empty chamber as the baseline. In a sheet network, the solid material forms a thin wall centred on the minimal surface; in a solid network, it fills one of the two sub-volumes divided by that surface.

## Computational model and boundary conditions {#method}

I reconstructed the planar geometry in ANSYS Fluent. An 8 × 8 × 2 mm insert occupied the centre of a 20 × 10 × 2 mm chamber with 0.5 mm walls. The model coupled energy transport in the reacting mixture to conduction in the insert and chamber walls.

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

The table reports the nominal inlet conditions applied across all simulated cases. I calculated the mean wall centreline temperature from 21 axial samples at 1 mm intervals. Radiation efficiency is the ratio of net wall radiation to the nominal chemical power input.

## Comparison with the published reference case {#validation}

Huang et al. measured the outer-wall centreline temperature at 100 W and 110 W. At an equivalence ratio of 1.2 and an 85% H₂ / 15% NH₃ fuel blend, they reported maximum relative errors of 3.31% and 3.20% between their simulations and experiments, respectively (Fig. 3).

For the empty chamber at 100 W, I used the SST k–ω closure, whereas Huang et al. used standard k–ε. The simulated temperature maximum occurred approximately 4 mm downstream of the inlet, compared with 4.8 mm in the published profile (Fig. 5). Both profiles declined downstream. This comparison verifies that the reconstructed baseline captures the axial location and downstream decay of the wall-temperature peak under the SST k–ω closure.

| Indicator | Reproduced 100 W baseline |
| --- | ---: |
| Mean axial wall centreline temperature | 1134.8 K |
| Peak sampled wall centreline temperature | 1190.5 K |
| Pressure drop | 32.0 Pa |
| Radiation efficiency | 25.8% |

## Mesh sensitivity {#mesh}

I sampled wall temperature along the same 20 mm centreline on three meshes at 100 W. The values below summarise the Fluent centreline readings.

| Mesh | Cell count | Peak temperature (K) | Mean temperature (K) |
| --- | ---: | ---: | ---: |
| Coarse | 96,359 | 1194 | 1103.7 |
| Intermediate | 274,437 | 1196 | 1143.5 |
| Fine | 372,450 | 1184 | 1105.7 |

Peak sampled wall temperatures varied by 12 K (about 1%) across the three meshes, while the mean centreline temperature varied by 39.8 K (3.6% relative to the lowest value) and did not change monotonically between the intermediate and fine grids. The peak value is therefore relatively insensitive to mesh density at this resolution, whereas the mean profile still shows noticeable grid dependence; further refinement would be needed to confirm formal grid convergence.

## Results and discussion {#results}

### Axial wall temperature profiles

<figure style="margin:1.5rem 0"><img src="../images/tpms/sheet-temperature.webp" alt="Wall temperature along the sheet networks and empty combustor at 100 W" style="display:block;width:100%;height:auto"><figcaption style="margin-top:.5rem;font-size:.9em">Figure 2. Outer-wall centreline temperatures for the four sheet networks at 100 W. The dashed line shows the empty combustor.</figcaption></figure>

For the sheet inserts, wall temperature peaked 6–7 mm downstream of the inlet: Diamond and I-WP reached about 1350 K, whereas Gyroid and Primitive stayed below 1300 K, with Gyroid showing the steepest downstream drop.

<figure style="margin:1.5rem 0"><img src="../images/tpms/solid-temperature.webp" alt="Wall temperature along the solid networks and empty combustor at 100 W" style="display:block;width:100%;height:auto"><figcaption style="margin-top:.5rem;font-size:.9em">Figure 3. Outer-wall centreline temperatures for the four solid networks at 100 W. The dashed line shows the empty combustor.</figcaption></figure>

The solid Gyroid peaked lower and earlier, at roughly 1210 K around 4 mm from the inlet, compared with 1300–1340 K at 6–7 mm for the other solid networks. By 10 mm downstream, its wall temperature had dropped to about 1050 K—roughly 160–180 K below the remaining cases. A shorter residence time in the reaction zone may lower fuel conversion in the solid Gyroid, though separating incomplete combustion from conjugate heat-transfer effects would require checking local velocity fields and outlet H₂/NH₃ mass fractions.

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

The solid Diamond configuration produced the highest simulated radiation efficiency, 30.9%, compared with 25.8% for the empty chamber. The corresponding pressure drop increased from 32.0 to 114.2 Pa. Both Gyroid variants yielded lower radiation efficiencies than the empty chamber.

### Effect of network representation

| Topology | Pressure drop reduction | Radiation efficiency change (percentage points) |
| --- | ---: | ---: |
| Diamond | 34.6% | +0.4 |
| Gyroid | 32.7% | −3.4 |
| I-WP | 37.4% | −0.4 |
| Primitive | 20.6% | +2.1 |

Across all four topologies at 100 W, solid networks had 20.6–37.4% lower pressure drops than the corresponding sheet networks. The impact on radiation efficiency was mixed: switching to a solid network raised efficiency by 2.1 percentage points for Primitive, lowered it by 3.4 points for Gyroid, and changed Diamond (+0.4) and I-WP (−0.4) only slightly.

Comparing the two best-performing solid inserts at 100 W, solid Diamond reached the highest overall radiation efficiency (30.9%, +5.1 points over the empty chamber) at 114.2 Pa, whereas solid I-WP gave a slightly lower pressure drop (107.2 Pa, down 37.4% from its sheet variant) with 29.7% efficiency—a direct trade-off of 1.2 percentage points in radiation efficiency against 7.0 Pa in pressure loss.

## Key takeaways and extensions

At 100 W, solid TPMS inserts reduced pressure drop by 20.6–37.4% relative to sheet inserts of the same topology, with solid Diamond giving the highest simulated radiation efficiency (30.9% versus 25.8% for the empty chamber). Useful next steps would be to vary porosity, input power and ammonia fraction, and to inspect residence time and unburnt outlet species to clarify why Gyroid underperformed. Over a wider parametric sweep, a surrogate model for pressure drop and radiation efficiency—tested on held-out geometries and operating points—could also support multi-objective combustor design.



## Reference

Huang, Z., Sun, X., Liu, Z., Liu, H., Tu, Y., & Peng, Q. (2026). [Orthogonal design of TPMS configuration for improving heat transfer and radiation power in micro-scale combustor firing binary mixtures of H₂/NH₃/CH₄ fuel](https://doi.org/10.1016/j.applthermaleng.2026.132053). *Applied Thermal Engineering*, 302, 132053.
