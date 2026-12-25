---
title: Thermal and Hydraulic Performance of TPMS Micro-Combustors
date: 2026-10-01
featured: true
context: Independent computational study
summary: This study examines how the geometry of triply periodic minimal surface (TPMS) inserts affects radiative heat transfer and pressure loss in an ammonia–hydrogen micro-combustor. Three-dimensional CFD simulations at 100 W compared sheet and solid variants of four topologies with an empty chamber. Among the four paired cases at 100 W, solid inserts exhibited lower pressure drops than their sheet counterparts, while the effect on radiation efficiency depended on the topology. Solid Diamond achieved the highest radiation efficiency (30.9% versus 25.8% for the empty chamber), with a corresponding increase in pressure drop from 32.0 to 114.2 Pa.
homeSummary: Compared eight TPMS insert configurations to assess radiative heat transfer and pressure loss in micro-combustors.
tags: CFD, ANSYS Fluent, TPMS, Reacting flow, Conjugate heat transfer
keywords: Diamond Gyroid I-WP Primitive ammonia hydrogen NH3 H2 micro-combustor MTPV sheet solid network porosity
---

## Research question

A micro-combustor designed for radiative heat transfer must maintain a high wall temperature without imposing excessive resistance to flow. This study examines how the geometry of an internal porous insert affects those two objectives at a fixed nominal input power.

Huang et al. (2026) investigated the arrangement of triply periodic minimal surfaces (TPMS) in a planar combustor. I adapted their geometry to compare two representations of each surface. A sheet network consists of a thin layer centred on the surface. A solid network occupies one of the two volumes separated by that surface.

The comparison comprised sheet and solid variants of Diamond, Gyroid, I-WP and Primitive, together with an empty chamber as the reference case.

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

Peak sampled wall temperatures differed by 12 K (approximately 1%), while mean centreline temperatures differed by 39.8 K (approximately 3.6% relative to the lowest mean). The peak temperature was relatively insensitive to mesh refinement, whereas the mean temperature retained a measurable grid dependence. Further refinement would be required to establish grid convergence.

## Results and discussion {#results}

### Axial wall temperature profiles

<figure style="margin:1.5rem 0"><img src="../images/tpms/sheet-temperature.webp" alt="Wall temperature along the sheet networks and empty combustor at 100 W" style="display:block;width:100%;height:auto"><figcaption style="margin-top:.5rem;font-size:.9em">Figure 2. Outer-wall centreline temperatures for the four sheet networks at 100 W. The dashed line shows the empty combustor.</figcaption></figure>

For the sheet inserts, wall temperature peaked 6–7 mm downstream of the inlet. Diamond and I-WP reached approximately 1350 K. Gyroid and Primitive peaked below 1300 K, with Gyroid exhibiting the steepest downstream decline.

<figure style="margin:1.5rem 0"><img src="../images/tpms/solid-temperature.webp" alt="Wall temperature along the solid networks and empty combustor at 100 W" style="display:block;width:100%;height:auto"><figcaption style="margin-top:.5rem;font-size:.9em">Figure 3. Outer-wall centreline temperatures for the four solid networks at 100 W. The dashed line shows the empty combustor.</figcaption></figure>

The solid Gyroid reached a maximum wall temperature of approximately 1210 K at 4 mm. The other solid networks peaked at 1300–1340 K between 6 and 7 mm. At 10 mm, the Gyroid wall temperature had fallen to approximately 1050 K, 160–180 K below the other configurations.

A shorter residence time in the reaction zone could contribute to lower fuel conversion in the solid Gyroid. Analysis of local velocity fields and outlet H₂/NH₃ mass fractions could help distinguish combustion-conversion effects from conjugate heat transport.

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

In the four paired configurations examined at 100 W, the solid networks exhibited lower pressure drops than the corresponding sheet networks. Radiation efficiency increased by 2.1 percentage points for Primitive and decreased by 3.4 percentage points for Gyroid. I-WP exhibited the largest reduction in pressure drop with a comparatively small change in radiation efficiency.

At the nominal operating point, solid Diamond achieves the highest overall radiation efficiency (30.9%, +5.1 percentage points over the empty chamber), whereas solid I-WP delivers the largest pressure-drop reduction relative to its sheet counterpart (37.4%)—representing a clear 1.2 percentage-point versus 7.0 Pa thermal–hydraulic trade-off between the two leading solid designs.

## Key takeaways and extensions

For the four paired TPMS topologies at 100 W, solid networks exhibited pressure drops 20.6–37.4% lower than their sheet counterparts, with solid Diamond achieving the highest simulated radiation efficiency (30.9% versus 25.8% for the empty chamber). Potential research extensions include parametric studies of porosity, input power and ammonia fraction. Examining residence time and residual fuel at the outlet could help clarify the relationship between flow resistance and fuel conversion.

Another possible direction is to develop surrogate models for pressure drop and radiation efficiency. Evaluation on withheld geometries and operating conditions could assess their suitability for multi-objective design studies.



## Reference

Huang, Z., Sun, X., Liu, Z., Liu, H., Tu, Y., & Peng, Q. (2026). [Orthogonal design of TPMS configuration for improving heat transfer and radiation power in micro-scale combustor firing binary mixtures of H₂/NH₃/CH₄ fuel](https://doi.org/10.1016/j.applthermaleng.2026.132053). *Applied Thermal Engineering*, 302, 132053.
