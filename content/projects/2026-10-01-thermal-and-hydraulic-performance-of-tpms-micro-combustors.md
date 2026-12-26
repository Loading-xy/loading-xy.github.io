---
title: Thermal and Hydraulic Performance of TPMS Micro-Combustors
date: 2026-10-01
featured: true
context: Independent computational study
summary: This study examines how the geometry of a triply periodic minimal surface (TPMS) insert affects radiative heat transfer and pressure loss in an ammonia–hydrogen micro-combustor. I used ANSYS Fluent to compare sheet and solid networks of four topologies with an empty chamber at 100 W. For each topology, the solid network produced a lower pressure drop than the sheet network. Which network gave the higher radiation efficiency depended on the topology.
homeSummary: Compared eight TPMS structures to assess radiative heat transfer and pressure loss performances in micro-combustors.
tags: CFD, ANSYS Fluent, TPMS, Reacting flow, Conjugate heat transfer
keywords: Diamond Gyroid I-WP Primitive ammonia hydrogen NH3 H2 micro-combustor MTPV sheet solid network porosity
---

## Research question

A micro-combustor for thermophotovoltaic power generation must maintain a high outer-wall temperature without imposing excessive flow resistance. How does the internal geometry of a porous insert affect these two requirements?

## Computational model and boundary conditions {#method}

I adapted the chamber geometry of Huang et al. (2026) to compare sheet and solid networks for four TPMS topologies. In a sheet network, the solid material forms a thin wall centred on the minimal surface. In a solid network, it fills one of the two sub-volumes divided by that surface.

As shown in Figure 1, an 8 × 8 × 2 mm TPMS insert occupied the centre of a 20 × 10 × 2 mm chamber with 0.5 mm walls. The ANSYS Fluent model coupled energy transport in the reacting mixture to conduction in the insert and chamber walls.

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

## Comparison with the published reference case {#validation}

Huang et al. measured the outer-wall centreline temperature at 100 W and 110 W. At an equivalence ratio of 1.2 and a fuel composition of 85% H₂ and 15% NH₃ by mole, they reported maximum relative errors of 3.31% and 3.20%, respectively, between their simulations and experiments (Figure 2).

<figure style="margin:1.5rem 0"><img src="../images/tpms/huang-fig3.png" alt="Figure 2. Outer-wall centreline temperatures measured and simulated by Huang et al. at (a) 100 W and (b) 110 W." style="display:block;width:100%;max-width:748px;height:auto;margin:auto"><figcaption style="margin-top:.5rem;font-size:.9em">Figure 2. Outer-wall centreline temperatures measured and simulated by Huang et al. at (a) 100 W and (b) 110 W. Source: <a href="https://doi.org/10.1016/j.applthermaleng.2026.132053">Huang et al. (2026)</a>, Fig. 3, p. 4. © 2026 Elsevier Ltd.</figcaption></figure>

In my simulations, I calculated the mean wall centreline temperature from 42 axial samples spaced 0.5 mm apart. I calculated radiation efficiency by dividing the net power radiated by the walls by the nominal chemical input power.

For the empty chamber at 100 W, my simulation placed the wall-temperature peak about 4 mm downstream of the inlet. Huang et al. reported a peak at approximately 4.8 mm for the empty chamber (Figure 3). Both profiles declined downstream. The comparison shows qualitative agreement in the peak location and downstream trend. The relative errors in Figure 2 apply to the simulations by Huang et al.

<figure style="margin:1.5rem 0"><img src="../images/tpms/huang-fig5.png" alt="Figure 3. Published wall-temperature profiles at 100 W. The black curve with square markers represents the empty chamber used for comparison." style="display:block;width:100%;max-width:490px;height:auto;margin:auto"><figcaption style="margin-top:.5rem;font-size:.9em">Figure 3. Published wall-temperature profiles at 100 W. The black curve with square markers represents the empty chamber used for comparison. Source: <a href="https://doi.org/10.1016/j.applthermaleng.2026.132053">Huang et al. (2026)</a>, Fig. 5, p. 5. © 2026 Elsevier Ltd.</figcaption></figure>

## Mesh sensitivity {#mesh}

The table compares outer-wall centreline temperatures from three Fluent meshes.

| Mesh | Cell count | Peak temperature (K) | Mean temperature (K) |
| --- | ---: | ---: | ---: |
| Coarse | 96,359 | 1194 | 1103.7 |
| Intermediate | 274,437 | 1196 | 1143.5 |
| Fine | 372,450 | 1184 | 1105.7 |

Peak temperatures differed by 12 K (about 1%) across the three meshes. The mean centreline temperature varied by 39.8 K (3.6% of the lowest value) and changed non-monotonically with mesh refinement. The largest differences occurred near the outlet. I therefore used the peak temperatures to compare the main reaction region, while treating the downstream profiles and centreline averages as mesh-sensitive.

## Results and discussion {#results}

### Axial wall temperature profiles

<figure style="margin:1.5rem 0"><img src="../images/tpms/sheet-temperature.webp" alt="Wall temperature along the sheet networks and empty combustor at 100 W" style="display:block;width:100%;height:auto"><figcaption style="margin-top:.5rem;font-size:.9em">Figure 4. Outer-wall centreline temperatures for the four sheet networks at 100 W. The dashed line shows the empty combustor.</figcaption></figure>

For the sheet inserts, wall temperature peaked 6–7 mm downstream of the inlet: Diamond and I-WP reached about 1350 K, whereas Gyroid and Primitive stayed below 1300 K, with Gyroid showing the steepest downstream drop.

<figure style="margin:1.5rem 0"><img src="../images/tpms/solid-temperature.webp" alt="Wall temperature along the solid networks and empty combustor at 100 W" style="display:block;width:100%;height:auto"><figcaption style="margin-top:.5rem;font-size:.9em">Figure 5. Outer-wall centreline temperatures for the four solid networks at 100 W. The dashed line shows the empty combustor.</figcaption></figure>

The solid Gyroid peaked lower and earlier, at roughly 1210 K around 4 mm from the inlet, compared with 1300–1340 K at 6–7 mm for the other solid networks. By 10 mm downstream, its wall temperature had dropped to about 1050 K. A shorter residence time in the reaction zone may lower fuel conversion in the solid Gyroid.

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

Solid Diamond gave the highest simulated radiation efficiency at 30.9%, compared with 25.8% for the empty chamber. The corresponding pressure drop increased from 32.0 to 114.2 Pa. Both Gyroid variants yielded lower radiation efficiencies than the empty chamber. Across all four topologies, solid networks had 20.6–37.4% lower pressure drops than the corresponding sheet networks.

### Effect of network representation

| Topology | Pressure drop reduction | Radiation efficiency change (percentage points) |
| --- | ---: | ---: |
| Diamond | 34.6% | +0.4 |
| Gyroid | 32.7% | −3.4 |
| I-WP | 37.4% | −0.4 |
| Primitive | 20.6% | +2.1 |

Switching from a sheet to a solid network raised radiation efficiency by 2.1 percentage points for Primitive but lowered it by 3.4 percentage points for Gyroid.

## Key takeaways and extensions

At 100 W, solid TPMS inserts reduced pressure drop by 20.6–37.4% relative to sheet inserts of the same topology, with solid Diamond giving the highest simulated radiation efficiency. Useful next steps would be to vary porosity, input power and ammonia fraction, and to inspect residence time. Over a wider parametric sweep, a surrogate model for pressure drop and radiation efficiency could also support multi-objective combustor design.

## Reference

Huang, Z., Sun, X., Liu, Z., Liu, H., Tu, Y., & Peng, Q. (2026). [Orthogonal design of TPMS configuration for improving heat transfer and radiation power in micro-scale combustor firing binary mixtures of H₂/NH₃/CH₄ fuel](https://doi.org/10.1016/j.applthermaleng.2026.132053). *Applied Thermal Engineering*, 302, 132053.
