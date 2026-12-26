---
title: Cooperative UAV Positioning with GNSS and Inter-Aircraft Ranging
date: 2026-11-13
course: AAE4203
courseName: Guidance and Navigation
subtitle: Cooperative UAV Positioning with GNSS and Inter-Aircraft Ranging
summary: I studied how satellite geometry and measurement uncertainty affect relative positioning. In a MATLAB replication study, I analysed 10,000 Monte Carlo trials to compare three estimators and explain why a lower 3D error can coincide with a larger error along one axis.
homeSummary: Used Monte Carlo sensitivity analysis in MATLAB to evaluate cooperative UAV positioning.
tags: MATLAB, GNSS, UWB, Weighted least squares, Monte Carlo simulation
keywords: cooperative relative navigation CRN peer-to-peer P2P UWB double differencing DD satellite visibility drone swarms WLS CDF relative positioning numerical simulation research reproduction V2X
---

## 1. Research question

This study examines how direct inter-aircraft ranging and observations from a third UAV affect the estimated baseline between two aircraft. In one simulated epoch, the three-dimensional error decreased from 19.08 m to 3.78 m with direct ranging and to 1.51 m with cooperative estimation.

Our group implemented the cooperative relative navigation method of [Shen et al. (2021)](https://doi.org/10.1049/rsn2.12023) in MATLAB. We evaluated three estimators on a common baseline and repeated the comparison over 10,000 noise realisations with fixed geometry.

[Simulation design](#simulation) · [Results](#results) · [Monte Carlo analysis](#statistics) · [Contribution](#involvement)

<figure class="nav-plot nav-scene">
<label class="nav-image"><input type="checkbox" aria-label="Enlarge or restore Urban canyon with three UAVs at different heights and 8, 6 and 4 visible satellites respectively."><img width="786" height="778" alt="Urban canyon with three UAVs at different heights and 8, 6 and 4 visible satellites respectively." loading="lazy"   Extracted: content/images/positioning/fig-1.png (53.7 KB) src="../images/positioning/fig-1.png"></label>
<figcaption>The simulated urban canyon. The baseline of interest runs from UAV 0, above the buildings, to UAV 2, the lowest aircraft. Group presentation, slide 18.</figcaption>
</figure>

## 2. Research background

Formation control requires a relative position vector. An inter-aircraft range constrains its magnitude but leaves the direction undetermined. GNSS measurements provide directional information through the geometry of visible satellites.

Three effects complicate GNSS positioning in urban environments.

- **Satellite blockage** reduces the number of common observations. Even when enough satellites remain, their directions may be too similar to constrain every coordinate well.
- **Multipath** occurs when reflected signals reach the antenna alongside a direct signal, distorting the measured travel time.
- **Non-line-of-sight reception** occurs when the direct path is blocked and a reflected signal travels a longer route.

To isolate the geometric effects of satellite visibility and inter-aircraft ranging, the simulation evaluates a static urban-canyon baseline under controlled Gaussian noise.

## 3. Mathematical formulation

### 3.1 GNSS pseudorange model

A Global Navigation Satellite System (GNSS) receiver estimates distance from signal travel time. For receiver <i>i</i> and satellite <i>s</i>, the code pseudorange includes geometric distance, clock offsets, propagation delays and measurement errors.

<div class="nav-equation"><math display="block"><msubsup><mi>ρ</mi><mi>i</mi><mi>s</mi></msubsup><mo>=</mo><msubsup><mi>r</mi><mi>i</mi><mi>s</mi></msubsup><mo>+</mo><mi>c</mi><mrow><mo>(</mo><msub><mrow><mi>δ</mi><mi>t</mi></mrow><mi>i</mi></msub><mo>−</mo><msup><mrow><mi>δ</mi><mi>t</mi></mrow><mi>s</mi></msup><mo>)</mo></mrow><mo>+</mo><msubsup><mi>I</mi><mi>i</mi><mi>s</mi></msubsup><mo>+</mo><msubsup><mi>T</mi><mi>i</mi><mi>s</mi></msubsup><mo>+</mo><msubsup><mi>M</mi><mi>i</mi><mi>s</mi></msubsup><mo>+</mo><msubsup><mi>ε</mi><mi>i</mi><mi>s</mi></msubsup></math></div>

| Term | Meaning |
| --- | --- |
| ρᵢˢ, rᵢˢ | Measured pseudorange and geometric distance |
| c | Speed of light |
| δtᵢ, δtˢ | Receiver and satellite clock offsets |
| Iᵢˢ, Tᵢˢ | Ionospheric and tropospheric delays |
| Mᵢˢ, εᵢˢ | Multipath error and receiver noise |

### 3.2 Double differencing

For receivers i and j observing satellites s and q at the same epoch, differencing across receivers cancels the common satellite clock term. A second difference across satellites cancels the receiver clock terms.

<div class="nav-equation"><math display="block"><msubsup><mi>D</mi><mrow><mi>i</mi><mi>j</mi></mrow><mrow><mi>s</mi><mi>q</mi></mrow></msubsup><mo>=</mo><mrow><mo>(</mo><msubsup><mi>ρ</mi><mi>j</mi><mi>s</mi></msubsup><mo>−</mo><msubsup><mi>ρ</mi><mi>i</mi><mi>s</mi></msubsup><mo>)</mo></mrow><mo>−</mo><mrow><mo>(</mo><msubsup><mi>ρ</mi><mi>j</mi><mi>q</mi></msubsup><mo>−</mo><msubsup><mi>ρ</mi><mi>i</mi><mi>q</mi></msubsup><mo>)</mo></mrow></math></div>

<figure class="nav-plot nav-sketch">
<svg viewBox="0 0 480 218" role="img" aria-label="Satellites s and q each send signals to both receivers i and j." fill="currentColor"><path d="M83 44L122 169M83 44L358 169" stroke="var(--cool)" stroke-width="2.4" fill="none"/><path d="M397 44L122 169M397 44L358 169" stroke="var(--accent)" stroke-dasharray="6 4" stroke-width="2.4" fill="none"/><path d="M122 169H358" stroke="currentColor" stroke-width="2"/><circle cx="83" cy="44" r="7" fill="var(--cool)"/><circle cx="397" cy="44" r="7" fill="var(--accent)"/><circle cx="122" cy="169" r="7" fill="currentColor"/><circle cx="358" cy="169" r="7" fill="currentColor"/><text x="83" y="22" text-anchor="middle">Satellite s</text><text x="397" y="22" text-anchor="middle">Satellite q</text><text x="122" y="201" text-anchor="middle">Receiver i</text><text x="358" y="201" text-anchor="middle">Receiver j</text><text x="240" y="157" text-anchor="middle">Baseline</text></svg>
<figcaption>Two receivers observe the same satellite pair. The four signal paths provide the four pseudoranges for one double difference.</figcaption>
</figure>

The baseline vector points from receiver i to receiver j. For a baseline short relative to the satellite range, the line-of-sight directions at the two receivers are approximately equal.

<div class="nav-equation"><math display="block"><msub><mi mathvariant="bold">b</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>=</mo><msub><mi mathvariant="bold">p</mi><mi>j</mi></msub><mo>−</mo><msub><mi mathvariant="bold">p</mi><mi>i</mi></msub></math></div>

<div class="nav-equation"><math display="block"><msubsup><mi>D</mi><mrow><mi>i</mi><mi>j</mi></mrow><mrow><mi>s</mi><mi>q</mi></mrow></msubsup><mo>≈</mo><mo>−</mo><msup><mrow><mo>(</mo><msup><mi mathvariant="bold">e</mi><mi>s</mi></msup><mo>−</mo><msup><mi mathvariant="bold">e</mi><mi>q</mi></msup><mo>)</mo></mrow><mi>T</mi></msup><msub><mi mathvariant="bold">b</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>+</mo><msubsup><mi>η</mi><mrow><mi>i</mi><mi>j</mi></mrow><mrow><mi>s</mi><mi>q</mi></mrow></msubsup></math></div>

Here, **e** denotes a unit vector from a receiver towards a satellite, and η collects the remaining error. Each satellite pair constrains a combination of east, north and up. If the available directions cluster together, some combinations remain weakly determined.

### 3.3 Peer-to-peer ranging

Ultra-wideband (UWB) ranging supplies a direct distance between aircraft. Its measurement error is denoted by ν.

<div class="nav-equation"><math display="block"><msub><mi>d</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>=</mo><mrow><mo>‖</mo><msub><mi mathvariant="bold">b</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>‖</mo></mrow><mo>+</mo><msub><mi>ν</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub></math></div>

Linearising around the current estimate at iteration <i>k</i> gives

<div class="nav-equation"><math display="block"><msub><mi>d</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>−</mo><mrow><mo>‖</mo><msubsup><mi mathvariant="bold">b</mi><mrow><mi>i</mi><mi>j</mi></mrow><mrow><mo>(</mo><mi>k</mi><mo>)</mo></mrow></msubsup><mo>‖</mo></mrow><mo>≈</mo><msup><mrow><mo>(</mo><msubsup><mi mathvariant="bold">u</mi><mrow><mi>i</mi><mi>j</mi></mrow><mrow><mo>(</mo><mi>k</mi><mo>)</mo></mrow></msubsup><mo>)</mo></mrow><mi>T</mi></msup><mrow><mi>Δ</mi><msub><mi mathvariant="bold">b</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub></mrow><mo>+</mo><msub><mi>ν</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub></math></div>

<div class="nav-equation"><math display="block"><msubsup><mi mathvariant="bold">u</mi><mrow><mi>i</mi><mi>j</mi></mrow><mrow><mo>(</mo><mi>k</mi><mo>)</mo></mrow></msubsup><mo>=</mo><mfrac><msubsup><mi mathvariant="bold">b</mi><mrow><mi>i</mi><mi>j</mi></mrow><mrow><mo>(</mo><mi>k</mi><mo>)</mo></mrow></msubsup><mrow><mo>‖</mo><msubsup><mi mathvariant="bold">b</mi><mrow><mi>i</mi><mi>j</mi></mrow><mrow><mo>(</mo><mi>k</mi><mo>)</mo></mrow></msubsup><mo>‖</mo></mrow></mfrac></math></div>

The unit vector **u** points along the estimated baseline. To first order, a range observation constrains the component of the correction parallel to this vector.

### 3.4 Weighted least squares

We combine the linearised residuals in **r** and the measurement sensitivities in **H**. Weighted least squares (WLS) uses the observation covariance Σ to account for uncertainty. Double differences that share a reference satellite can also share noise.

<div class="nav-equation"><math display="block"><mi mathvariant="bold">r</mi><mo>=</mo><mi mathvariant="bold">H</mi><mrow><mi>Δ</mi><mi mathvariant="bold">b</mi></mrow><mo>+</mo><mi mathvariant="bold">ε</mi><mo>,</mo><mspace width="1em"/><mi mathvariant="bold">W</mi><mo>=</mo><msup><mi mathvariant="bold">Σ</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup></math></div>

<div class="nav-equation"><math display="block"><mrow><mi>Δ</mi><mi mathvariant="bold">b</mi></mrow><mo>=</mo><msup><mrow><mo>(</mo><msup><mi mathvariant="bold">H</mi><mi>T</mi></msup><mi mathvariant="bold">W</mi><mi mathvariant="bold">H</mi><mo>)</mo></mrow><mrow><mo>−</mo><mn>1</mn></mrow></msup><msup><mi mathvariant="bold">H</mi><mi>T</mi></msup><mi mathvariant="bold">W</mi><mi mathvariant="bold">r</mi></math></div>

<div class="nav-equation"><math display="block"><msubsup><mi mathvariant="bold">b</mi><mrow><mi>i</mi><mi>j</mi></mrow><mrow><mo>(</mo><mi>k</mi><mo>+</mo><mn>1</mn><mo>)</mo></mrow></msubsup><mo>=</mo><msubsup><mi mathvariant="bold">b</mi><mrow><mi>i</mi><mi>j</mi></mrow><mrow><mo>(</mo><mi>k</mi><mo>)</mo></mrow></msubsup><mo>+</mo><mrow><mi>Δ</mi><msub><mi mathvariant="bold">b</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub></mrow></math></div>

Each iteration updates the baseline and recomputes the residuals and sensitivities. A unique unconstrained correction requires a full-column-rank design matrix and a positive-definite measurement covariance matrix.

## 4. Cooperative relative navigation

The directed baselines of three aircraft satisfy a closure constraint. In the simulated geometry, the displacement from UAV 0 to UAV 2 equals the sum of the displacements through UAV 1.

<div class="nav-equation"><math display="block"><msub><mi mathvariant="bold">b</mi><mn>02</mn></msub><mo>=</mo><msub><mi mathvariant="bold">b</mi><mn>01</mn></msub><mo>+</mo><msub><mi mathvariant="bold">b</mi><mn>12</mn></msub></math></div>

<figure class="nav-plot nav-sketch">
<svg viewBox="0 0 480 222" role="img" aria-label="Baseline 02 follows the direct route. Baselines 01 and 12 connect the same endpoints through UAV 1." fill="currentColor"><path d="M58 170L240 47L422 170" fill="none" stroke="var(--cool)" stroke-width="2.8"/><path d="M58 170H422" stroke="var(--accent)" stroke-width="3"/><path d="M143 104l12 1-4 11M327 94l5 15-14 1" fill="none" stroke="var(--cool)" stroke-width="3"/><path d="M234 163l13 7-13 7" fill="none" stroke="var(--accent)" stroke-width="3"/><circle cx="58" cy="170" r="7" fill="currentColor"/><circle cx="240" cy="47" r="7" fill="currentColor"/><circle cx="422" cy="170" r="7" fill="currentColor"/><text x="58" y="203" text-anchor="middle">UAV 0</text><text x="240" y="27" text-anchor="middle">UAV 1</text><text x="422" y="203" text-anchor="middle">UAV 2</text><text x="115" y="98" text-anchor="middle">b₀₁</text><text x="365" y="98" text-anchor="middle">b₁₂</text><text x="240" y="154" text-anchor="middle">b₀₂</text></svg>
<figcaption>The direct baseline and the two links through UAV 1 describe the same displacement. Schematic geometry, independent of the simulated flight heights.</figcaption>
</figure>

1. **Pairwise estimation.** For each pair with sufficient observations, combine GNSS double differences and a direct UWB range to obtain an initial baseline estimate.
2. **Cooperative estimation.** Express the measurements involving the third UAV in terms of the linked baselines. A second WLS step uses these constraints to refine the target estimate, taking the uncertainty of the first-stage estimates into account.

The joint formulation can use partial information from a link that lacks sufficient independent observations for a standalone three-dimensional estimate.

## 5. Numerical simulation {#simulation}

### 5.1 Satellite visibility

We simulated three stationary UAVs at different elevations in an urban canyon. UAVs 0, 1 and 2 observed eight, six and four satellites, respectively.

<figure class="nav-plot nav-skies">
<div class="nav-grid"><label class="nav-image"><input type="checkbox" aria-label="Enlarge or restore Skyplot for UAV 0 with 8 visible satellites."><img width="506" height="483" alt="Skyplot for UAV 0 with 8 visible satellites." loading="lazy"   Extracted: content/images/positioning/fig-2.png (27 KB) src="../images/positioning/fig-2.png"></label>
<label class="nav-image"><input type="checkbox" aria-label="Enlarge or restore Skyplot for UAV 1 with 6 visible satellites."><img width="535" height="506" alt="Skyplot for UAV 1 with 6 visible satellites." loading="lazy"   Extracted: content/images/positioning/fig-3.png (33.7 KB) src="../images/positioning/fig-3.png"></label>
<label class="nav-image"><input type="checkbox" aria-label="Enlarge or restore Skyplot for UAV 2 with 4 visible satellites."><img width="496" height="492" alt="Skyplot for UAV 2 with 4 visible satellites." loading="lazy"   Extracted: content/images/positioning/fig-4.png (33.1 KB) src="../images/positioning/fig-4.png"></label></div>
<figcaption>Red markers show visible satellites. The shaded portions of the sky are obstructed. Select a skyplot to enlarge it. Group presentation, slide 18.</figcaption>
</figure>

The four satellites visible to UAV 2 clustered near the zenith. Their similar vertical line-of-sight components yielded small vertical coefficients after double differencing, weakening the constraint on relative height.

### 5.2 Simulation settings

| Parameter | Configuration |
| --- | --- |
| Platform | MATLAB |
| Geometry | Three stationary UAVs with 8, 6 and 4 visible satellites |
| Initial position | Single point positioning (SPP) |
| Observations | GNSS code pseudoranges and inter-UAV UWB ranges |
| Noise model | Gaussian measurement noise |
| Estimator | Iterative weighted least squares |
| Monte Carlo trials | 10,000 |
| Coordinate frame | East, north, up (ENU) |
| Target baseline | UAV 0 to UAV 2 |

### 5.3 Three estimators

| Method | GNSS double differences | Direct UWB range | Third UAV |
| --- | --- | --- | --- |
| DD only | Yes | No | No |
| DD + P2P | Yes | Yes | No |
| CRN | Yes | Yes | Yes |

The first comparison isolates the contribution of direct ranging. The second evaluates the additional information provided by the third aircraft.

## 6. Simulation results and analysis {#results}

### 6.1 Single-epoch results

All three estimates refer to the same reference baseline. The first three rows report absolute component errors. The final row reports the Euclidean norm of the baseline error.

| Error | DD only | DD + P2P | CRN |
| --- | ---: | ---: | ---: |
| East | 1.20 m | 1.10 m | 1.10 m |
| North | 2.30 m | 3.12 m | 0.94 m |
| Up | 18.90 m | 1.83 m | 0.45 m |
| **3D** | **19.08 m** | **3.78 m** | **1.51 m** |

*UAV 0 to UAV 2, one simulated epoch. Values follow the component tables in slides 19–20 of our group presentation.*

<figure class="nav-plot nav-chart">
<svg viewBox="0 0 560 427" role="img" aria-label="Absolute error in metres. All values are listed in the table above." fill="currentColor"><path d="M96 41V365" stroke="var(--line)" stroke-width="1"/><text x="96" y="389" text-anchor="middle">0</text><path d="M201 41V365" stroke="var(--line)" stroke-width="1"/><text x="201" y="389" text-anchor="middle">5</text><path d="M306 41V365" stroke="var(--line)" stroke-width="1"/><text x="306" y="389" text-anchor="middle">10</text><path d="M411 41V365" stroke="var(--line)" stroke-width="1"/><text x="411" y="389" text-anchor="middle">15</text><path d="M516 41V365" stroke="var(--line)" stroke-width="1"/><text x="516" y="389" text-anchor="middle">20</text><rect x="58" y="8" width="18" height="13" fill="var(--gray)"/><text x="84" y="21" text-anchor="start">DD only</text><rect x="219" y="8" width="18" height="13" fill="var(--cool)"/><text x="245" y="21" text-anchor="start">DD + P2P</text><rect x="403" y="8" width="18" height="13" fill="var(--accent)"/><text x="429" y="21" text-anchor="start">CRN</text><text x="12" y="85" text-anchor="start">East</text><rect x="96" y="56" width="25.2" height="13" fill="var(--gray)"/><text x="128.2" y="68" text-anchor="start">1.20</text><rect x="96" y="77" width="23.1" height="13" fill="var(--cool)"/><text x="126.1" y="89" text-anchor="start">1.10</text><rect x="96" y="98" width="23.1" height="13" fill="var(--accent)"/><text x="126.1" y="110" text-anchor="start">1.10</text><text x="12" y="165" text-anchor="start">North</text><rect x="96" y="136" width="48.3" height="13" fill="var(--gray)"/><text x="151.3" y="148" text-anchor="start">2.30</text><rect x="96" y="157" width="65.52" height="13" fill="var(--cool)"/><text x="168.51999999999998" y="169" text-anchor="start">3.12</text><rect x="96" y="178" width="19.74" height="13" fill="var(--accent)"/><text x="122.74" y="190" text-anchor="start">0.94</text><text x="12" y="245" text-anchor="start">Up</text><rect x="96" y="216" width="396.9" height="13" fill="var(--gray)"/><text x="499.9" y="228" text-anchor="start">18.90</text><rect x="96" y="237" width="38.43" height="13" fill="var(--cool)"/><text x="141.43" y="249" text-anchor="start">1.83</text><rect x="96" y="258" width="9.450000000000001" height="13" fill="var(--accent)"/><text x="112.45" y="270" text-anchor="start">0.45</text><text x="12" y="325" text-anchor="start">3D</text><rect x="96" y="296" width="400.67999999999995" height="13" fill="var(--gray)"/><text x="503.67999999999995" y="308" text-anchor="start">19.08</text><rect x="96" y="317" width="79.38" height="13" fill="var(--cool)"/><text x="182.38" y="329" text-anchor="start">3.78</text><rect x="96" y="338" width="31.71" height="13" fill="var(--accent)"/><text x="134.71" y="350" text-anchor="start">1.51</text><text x="306" y="418" text-anchor="middle">Absolute error (m)</text></svg>
<figcaption>All four groups use the same scale. The vertical error accounts for most of the change in the 3D estimate.</figcaption>
</figure>

The direct UWB range reduced the 3D error by **80.19%**. Incorporating the third UAV reduced the remaining error by **60.05%**. Together, these changes amounted to a **92.09% reduction for this epoch** relative to DD alone.

### 6.2 Directional dependence of the estimation error

Adding the direct range reduced the vertical error by 17.07 m while increasing the north error by 0.82 m. A scalar range can accommodate several combinations of northward and vertical displacement. In this epoch, the weighted least-squares update improved the height estimate at the expense of the north component.

Incorporating the third UAV resolves this single-range trade-off, simultaneously reducing the north error from 3.12 to 0.94 m and the vertical error from 1.83 to 0.45 m while holding the east error at 1.10 m.

## 7. Monte Carlo simulation and statistical analysis {#statistics}

We held the receiver and satellite geometry fixed and generated 10,000 measurement-noise realisations. The empirical cumulative distribution function (CDF) summarises the error distribution for each estimator.

<div class="nav-equation"><math display="block"><msub><mover><mi>F</mi><mo>^</mo></mover><mi>E</mi></msub><mrow><mo>(</mo><mi>e</mi><mo>)</mo></mrow><mo>=</mo><mfrac><mn>1</mn><mi>N</mi></mfrac><munderover><mo>∑</mo><mrow><mi>k</mi><mo>=</mo><mn>1</mn></mrow><mi>N</mi></munderover><mn>1</mn><mrow><mo>(</mo><msub><mi>E</mi><mi>k</mi></msub><mo>≤</mo><mi>e</mi><mo>)</mo></mrow></math></div>

At a threshold <i>e</i>, the empirical CDF counts the fraction of trials with error at or below that threshold. To compare methods at a fixed probability, follow a horizontal line across the graph. The curve farther left reaches that probability at a smaller error. The horizontal axes use logarithmic scales.

<figure class="nav-plot ">
<div class="nav-grid"><label class="nav-image"><input type="checkbox" aria-label="Enlarge or restore East error distributions. The CRN curve lies mostly left of the other two."><img width="610" height="458" alt="East error distributions. The CRN curve lies mostly left of the other two." loading="lazy"   Extracted: content/images/positioning/fig-5.png (45.6 KB) src="../images/positioning/fig-5.png"></label>
<label class="nav-image"><input type="checkbox" aria-label="Enlarge or restore North error distributions. The range-assisted curves cross."><img width="632" height="458" alt="North error distributions. The range-assisted curves cross." loading="lazy"   Extracted: content/images/positioning/fig-6.png (43.9 KB) src="../images/positioning/fig-6.png"></label>
<label class="nav-image"><input type="checkbox" aria-label="Enlarge or restore Up error distributions. Direct ranging markedly reduces vertical errors."><img width="622" height="478" alt="Up error distributions. Direct ranging markedly reduces vertical errors." loading="lazy"   Extracted: content/images/positioning/fig-7.png (46.7 KB) src="../images/positioning/fig-7.png"></label>
<label class="nav-image"><input type="checkbox" aria-label="Enlarge or restore 3D error distributions. Both range-assisted methods improve on DD alone."><img width="626" height="483" alt="3D error distributions. Both range-assisted methods improve on DD alone." loading="lazy"   Extracted: content/images/positioning/fig-8.png (42 KB) src="../images/positioning/fig-8.png"></label></div>
<figcaption>Empirical CDFs for east, north, up and 3D errors. Each plot has its own horizontal scale. Select a plot to enlarge it. Group presentation, slide 22.</figcaption>
</figure>

Both range-assisted estimators reduced three-dimensional error relative to double differencing alone. The cooperative estimator generally yielded smaller east errors than the pairwise solution. While pairwise ranging already tightens the north-axis distribution across overlapping quantiles, CRN delivers the strongest overall 3D accuracy and consistently reduces east-axis error across the 10,000 trials.

A three-dimensional error norm can obscure differences between axes. For formation flight with a lateral separation constraint, the relevant component error should therefore accompany the aggregate metric.

## 8. Comparison with published research

We compared our selected epoch with the example from Shen et al. discussed in our presentation. The table uses the same simulation values as Section 6 throughout.

| Method | Published example | Our simulation |
| --- | ---: | ---: |
| DD only | 14.15 m | 19.08 m |
| DD + P2P | 2.58 m | 3.78 m |
| CRN | 1.76 m | 1.51 m |

*3D baseline error in metres. The published example is quoted from the comparison in slide 21. Our simulation column follows slides 19–20.*

Both studies exhibit the same performance hierarchy—direct ranging delivers the largest initial gain, and cooperative estimation achieves the lowest 3D error—validating the underlying geometric mechanism under independent noise realisations.

## 9. Takeaways and future extensions

Across both the representative epoch (92.1% 3D error reduction) and 10,000 Monte Carlo trials, combining peer-to-peer UWB ranging with third-UAV cooperation substantially mitigates urban-canyon satellite blockage. Natural extensions of this static benchmark include:

- **Motion.** Moving aircraft change both satellite visibility and baseline orientation. A dynamic simulation could test how quickly the solution recovers after a link is lost.
- **Measurement bias.** Reflected and obstructed signals can introduce persistent errors that a Gaussian noise model misses. Biased observations would test how sensitive the estimator is to its weighting assumptions.
- **Solution availability.** With too few independent observations, a 3D solution may be unavailable. A useful follow-up would report the fraction of trials with a valid solution alongside the error distribution for solved trials.
- **Sensor fusion.** Inertial measurements, visual odometry or barometric height could provide information between satellite updates. Flight data would help establish how long the combined estimate remains reliable.

## 10. Individual contribution {#involvement}



Within the four-person team, I analysed the MATLAB simulation results, compared the selected epoch with the published example and presented the component-wise and three-dimensional error distributions.

My analysis examined why a lower three-dimensional error can coincide with a larger north error and why the additional benefit of cooperation varied across directions.

**Group 4**  
Jiasheng Li, Xiao Li, **Yinhao Xu** and Zicheng Wang

Department of Aeronautical and Aviation Engineering  
The Hong Kong Polytechnic University

## References

1. Shen, J., Wang, S., Zhai, Y., & Zhan, X. (2021). [Cooperative relative navigation for multi-UAV systems by exploiting GNSS and peer-to-peer ranging measurements](https://doi.org/10.1049/rsn2.12023). *IET Radar, Sonar & Navigation*, 15(1), 21–36.
2. Gross, J. N., Gu, Y., & Rhudy, M. B. (2015). [Robust UAV relative navigation with DGPS, INS, and peer-to-peer radio ranging](https://doi.org/10.1109/TASE.2014.2383357). *IEEE Transactions on Automation Science and Engineering*, 12(3), 935–944.
3. Guo, K., Li, X., & Xie, L. (2020). [Ultra-wideband and odometry-based cooperative relative localization with application to multi-UAV formation control](https://doi.org/10.1109/TCYB.2019.2905570). *IEEE Transactions on Cybernetics*, 50(6), 2590–2603.
4. Group 4 (2026). *Cooperative positioning: UAV swarms sharing GNSS and ranging data*. AAE4203 presentation, The Hong Kong Polytechnic University, 13 November. Slides 17–23 and Appendices A–B.

<style>
.nav-equation { padding: .65em 0; overflow-x: auto; font-size: clamp(15px, 4.2vw, 21px) }
.nav-equation math { margin: auto; width: max-content; font-family: "Cambria Math", "STIX Two Math", math }
.nav-plot { break-inside: avoid }
.nav-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: center; gap: .75em }
.nav-skies .nav-grid { grid-template-columns: repeat(3, minmax(0, 1fr)) }
.nav-scene .nav-image { margin-inline: auto; max-width: 535px }
.nav-image { display: block; position: relative; cursor: zoom-in; overflow: auto; background: white }
.nav-image input { position: absolute; width: 1px; height: 1px; opacity: 0 }
.nav-image:focus-within { outline: 2px solid var(--accent); outline-offset: 2px }
.nav-image img { display: block; margin: auto; width: 100%; height: auto }
.nav-image:has(:checked) { grid-column: 1 / -1; max-width: 100%; cursor: zoom-out }
.nav-image input:checked + img { min-width: 100%; width: auto; max-width: none }
.nav-plot svg { font: 18px "Segoe UI",sans-serif; max-width: 580px; margin-inline: auto }
.nav-chart svg { font-size: 17px; max-width: 670px }
.nav-sketch,.nav-chart { border-block: 1px solid var(--line); padding: 18px 0 4px }
article:has(.nav-plot) li + li { margin-top: .55em }
article:has(.nav-plot) h2 { scroll-margin-top: 1em }
article:has(.nav-plot) :is(ul,ol) { padding-left: 1.35em }
article:has(.nav-plot) h2:last-of-type + ol { font-size: .9em; color: var(--gray) }
article:has(.nav-plot) :is(th,td) { overflow-wrap: break-word }
article:has(.nav-plot) table:not(:has(th:nth-child(3))) :is(td,th) { text-align: left }
article:has(.nav-plot) table:not(:has(th:nth-child(3))) td:last-child { color: var(--ink); font-weight: normal }
article:has(.nav-plot) table:not(:has(th:nth-child(3))) td:first-child { width: 32% }
@media (max-width: 575px) {
 .nav-grid,.nav-skies .nav-grid { grid-template-columns: minmax(0,1fr) }
 .nav-skies .nav-image { max-width: 340px; margin: auto }
 article:has(.nav-plot) :is(td,th) { font-size: 13px }
 .nav-equation:has(msubsup) { font-size: clamp(13px,3.78vw,19px) }
 .nav-chart svg { font-size: 20px }
 .nav-sketch svg { font-size: 20px }
}

</style>
