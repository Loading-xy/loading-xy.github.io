---
title: Cooperative positioning for three UAVs
date: 2026
course: AAE4203
summary: I presented the results of our MATLAB simulation of three UAVs. We compared GNSS alone with two methods that add ranges between aircraft and examined the error along each axis.
tags: MATLAB, GNSS, UWB, Weighted least squares
keywords: Guidance and Navigation Monte Carlo simulation
context: Guidance and Navigation
subtitle: Group study · My role was to present the numerical simulation and interpret the results.
---

In one simulated observation, almost all the positioning error was vertical. Adding a range between aircraft improved the height estimate, even as the north component got worse.

## What the third aircraft adds

Our MATLAB model placed three aircraft among buildings. The aircraft could see eight, six and four satellites respectively. We focused on the baseline from UAV 0 to UAV 2, the vector describing their separation in east, north and up coordinates.

We first estimated the baseline from double differences (DD) of GNSS pseudoranges. We then added a direct ultra-wideband range between the two aircraft. In the cooperative relative navigation (CRN) solution, measurements involving the third aircraft also constrained the estimate. The model used weighted least squares to combine observations with different uncertainties.

## One observation, three estimates

| Error (m) | DD | DD + range | CRN |
| --- | ---: | ---: | ---: |
| East | 1.20 | 1.10 | 1.10 |
| North | 2.30 | 3.12 | 0.94 |
| Up | 18.90 | 1.83 | 0.45 |
| 3D | 19.08 | 3.78 | 1.51 |

*Absolute component errors and the 3D error norm for one simulated epoch. Values are rounded as in the group presentation, slides 19–20. The same baseline appears in all three columns.*

The first added range cut the vertical error by 17.07 m. At the same time the north error grew by 0.82 m. A distance measurement constrains separation, but several combinations of north and vertical offsets can produce a similar separation. The third aircraft helped distinguish those combinations in this example.

## How representative was that result?

The 3D error fell by about 92% in this example. To see how often a method helps, we also compared cumulative error distributions under repeated noise draws. The MATLAB study used a static scene with a default of 10,000 trials. The north-error curves for the two range-assisted methods overlap in places. The advantage of cooperation depends on the component and the error threshold.

These results describe one simulated geometry. Flight data with changing visibility would help test how well the comparison carries over to moving aircraft.

---

Method reference   J. Shen et al. (2021), [Cooperative relative navigation for multi-UAV systems by exploiting GNSS and peer-to-peer ranging measurements](https://doi.org/10.1049/rsn2.12023). The numbers above come from our coursework simulation.

PolyU · Aviation Engineering · 2024/25 Programme Requirement Document  
[AAE4203 · B-169](https://www.polyu.edu.hk/aae/-/media/department/aae/programme/ae-scheme/ae-scheme-prd-2024-25_20240905.pdf#page=244)
