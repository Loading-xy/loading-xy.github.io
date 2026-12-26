---
title: Cooperative Positioning for UAV Swarms Using GNSS and Peer-to-Peer Ranging
date: 2026-11-13
course: AAE4203
context: Guidance and Navigation
subtitle: Research reproduction and numerical simulation
summary: Our group reproduced a three-UAV positioning study in MATLAB and compared three navigation methods across 10,000 Monte Carlo trials.
tags: MATLAB, GNSS, UWB, Weighted least squares, Monte Carlo simulation
keywords: cooperative relative navigation CRN peer-to-peer P2P UWB double differencing DD satellite visibility drone swarms WLS CDF relative positioning numerical simulation research reproduction V2X
---

## 1. Project overview

How much can a third aircraft help when two UAVs are trying to estimate their relative position? In one simulated observation, a direct radio range cut the 3D error from 19.08 m to 3.78 m. Adding information from the third aircraft brought it down to 1.51 m.

Our group reproduced the cooperative relative navigation approach described by [Shen et al. (2021)](https://doi.org/10.1049/rsn2.12023) in MATLAB. We compared three estimators on the same baseline, then repeated the experiment with different measurement noise to find out how often the extra information helped.

[Simulation setup](#simulation) · [Results](#results) · [Monte Carlo analysis](#statistics) · [My involvement](#involvement)

<figure class="nav-plot nav-scene">
<label class="nav-image"><input type="checkbox" aria-label="Enlarge or restore Urban canyon with three UAVs at different heights and 8, 6 and 4 visible satellites respectively."><img width="786" height="778" alt="Urban canyon with three UAVs at different heights and 8, 6 and 4 visible satellites respectively." loading="lazy"   Extracted: content/images/positioning/fig-1.png (53.7 KB) src="../images/positioning/fig-1.png"></label>
<figcaption>The simulated urban canyon. The baseline of interest runs from UAV 0, above the buildings, to UAV 2, the lowest aircraft. Group presentation, slide 18.</figcaption>
</figure>

## 2. Research background

To hold formation, a UAV needs to know where its neighbours are relative to itself. A scalar distance alone cannot tell the aircraft whether a neighbour is above it, alongside it or behind it. The same distinction matters for vehicles sharing positioning information in a V2X network.

Urban buildings complicate this task in three ways.

- **Satellite blockage** reduces the number of common observations. Even when enough satellites remain, their directions may be too similar to constrain every coordinate well.
- **Multipath** occurs when reflected signals reach the antenna alongside a direct signal, distorting the measured travel time.
- **Non-line-of-sight reception** occurs when the direct path is blocked and a reflected signal travels a longer route.

Our static simulation focused on visibility and geometry. We treated multipath and non-line-of-sight biases as limitations to investigate in future work.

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

Consider two receivers, <i>i</i> and <i>j</i>, observing the same two satellites, <i>s</i> and <i>q</i>, at the same epoch. Differencing the receivers’ measurements for each satellite cancels that satellite’s clock term. Subtracting the two differences removes the receiver clock terms.

<div class="nav-equation"><math display="block"><msubsup><mi>D</mi><mrow><mi>i</mi><mi>j</mi></mrow><mrow><mi>s</mi><mi>q</mi></mrow></msubsup><mo>=</mo><mrow><mo>(</mo><msubsup><mi>ρ</mi><mi>j</mi><mi>s</mi></msubsup><mo>−</mo><msubsup><mi>ρ</mi><mi>i</mi><mi>s</mi></msubsup><mo>)</mo></mrow><mo>−</mo><mrow><mo>(</mo><msubsup><mi>ρ</mi><mi>j</mi><mi>q</mi></msubsup><mo>−</mo><msubsup><mi>ρ</mi><mi>i</mi><mi>q</mi></msubsup><mo>)</mo></mrow></math></div>

<figure class="nav-plot nav-sketch">
<svg viewBox="0 0 480 218" role="img" aria-label="Satellites s and q each send signals to both receivers i and j." fill="currentColor"><path d="M83 44L122 169M83 44L358 169" stroke="var(--cool)" stroke-width="2.4" fill="none"/><path d="M397 44L122 169M397 44L358 169" stroke="var(--accent)" stroke-dasharray="6 4" stroke-width="2.4" fill="none"/><path d="M122 169H358" stroke="currentColor" stroke-width="2"/><circle cx="83" cy="44" r="7" fill="var(--cool)"/><circle cx="397" cy="44" r="7" fill="var(--accent)"/><circle cx="122" cy="169" r="7" fill="currentColor"/><circle cx="358" cy="169" r="7" fill="currentColor"/><text x="83" y="22" text-anchor="middle">Satellite s</text><text x="397" y="22" text-anchor="middle">Satellite q</text><text x="122" y="201" text-anchor="middle">Receiver i</text><text x="358" y="201" text-anchor="middle">Receiver j</text><text x="240" y="157" text-anchor="middle">Baseline</text></svg>
<figcaption>Two receivers observe the same satellite pair. The four signal paths provide the four pseudoranges for one double difference.</figcaption>
</figure>

The baseline is the vector from receiver <i>i</i> to receiver <i>j</i>. For a short baseline, nearby receivers see nearly the same satellite directions and experience similar atmospheric delays. The double difference then approximates a projection of the baseline.

<div class="nav-equation"><math display="block"><msub><mi mathvariant="bold">b</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>=</mo><msub><mi mathvariant="bold">p</mi><mi>j</mi></msub><mo>−</mo><msub><mi mathvariant="bold">p</mi><mi>i</mi></msub></math></div>

<div class="nav-equation"><math display="block"><msubsup><mi>D</mi><mrow><mi>i</mi><mi>j</mi></mrow><mrow><mi>s</mi><mi>q</mi></mrow></msubsup><mo>≈</mo><mo>−</mo><msup><mrow><mo>(</mo><msup><mi mathvariant="bold">e</mi><mi>s</mi></msup><mo>−</mo><msup><mi mathvariant="bold">e</mi><mi>q</mi></msup><mo>)</mo></mrow><mi>T</mi></msup><msub><mi mathvariant="bold">b</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>+</mo><msubsup><mi>η</mi><mrow><mi>i</mi><mi>j</mi></mrow><mrow><mi>s</mi><mi>q</mi></mrow></msubsup></math></div>

Here, **e** denotes a unit vector from a receiver towards a satellite, and η collects the remaining error. Each satellite pair constrains a combination of east, north and up. If the available directions cluster together, some combinations remain weakly determined.

### 3.3 Peer-to-peer ranging

Ultra-wideband (UWB) ranging supplies a direct distance between aircraft. Its measurement error is denoted by ν.

<div class="nav-equation"><math display="block"><msub><mi>d</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>=</mo><mrow><mo>‖</mo><msub><mi mathvariant="bold">b</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>‖</mo></mrow><mo>+</mo><msub><mi>ν</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub></math></div>

Linearising around the current estimate at iteration <i>k</i> gives

<div class="nav-equation"><math display="block"><msub><mi>d</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>−</mo><mrow><mo>‖</mo><msubsup><mi mathvariant="bold">b</mi><mrow><mi>i</mi><mi>j</mi></mrow><mrow><mo>(</mo><mi>k</mi><mo>)</mo></mrow></msubsup><mo>‖</mo></mrow><mo>≈</mo><msup><mrow><mo>(</mo><msubsup><mi mathvariant="bold">u</mi><mrow><mi>i</mi><mi>j</mi></mrow><mrow><mo>(</mo><mi>k</mi><mo>)</mo></mrow></msubsup><mo>)</mo></mrow><mi>T</mi></msup><mrow><mi>Δ</mi><msub><mi mathvariant="bold">b</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub></mrow><mo>+</mo><msub><mi>ν</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub></math></div>

<div class="nav-equation"><math display="block"><msubsup><mi mathvariant="bold">u</mi><mrow><mi>i</mi><mi>j</mi></mrow><mrow><mo>(</mo><mi>k</mi><mo>)</mo></mrow></msubsup><mo>=</mo><mfrac><msubsup><mi mathvariant="bold">b</mi><mrow><mi>i</mi><mi>j</mi></mrow><mrow><mo>(</mo><mi>k</mi><mo>)</mo></mrow></msubsup><mrow><mo>‖</mo><msubsup><mi mathvariant="bold">b</mi><mrow><mi>i</mi><mi>j</mi></mrow><mrow><mo>(</mo><mi>k</mi><mo>)</mo></mrow></msubsup><mo>‖</mo></mrow></mfrac></math></div>

The unit vector **u** points along the baseline. To first order, a displacement along this direction changes the measured distance most. A perpendicular displacement changes it very little. This helps explain why a better range estimate can improve the overall position while one coordinate gets worse.

### 3.4 Weighted least squares

We combine the linearised residuals in **r** and the measurement sensitivities in **H**. Weighted least squares (WLS) uses the observation covariance Σ to account for uncertainty. Double differences that share a reference satellite can also share noise.

<div class="nav-equation"><math display="block"><mi mathvariant="bold">r</mi><mo>=</mo><mi mathvariant="bold">H</mi><mrow><mi>Δ</mi><mi mathvariant="bold">b</mi></mrow><mo>+</mo><mi mathvariant="bold">ε</mi><mo>,</mo><mspace width="1em"/><mi mathvariant="bold">W</mi><mo>=</mo><msup><mi mathvariant="bold">Σ</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup></math></div>

<div class="nav-equation"><math display="block"><mrow><mi>Δ</mi><mi mathvariant="bold">b</mi></mrow><mo>=</mo><msup><mrow><mo>(</mo><msup><mi mathvariant="bold">H</mi><mi>T</mi></msup><mi mathvariant="bold">W</mi><mi mathvariant="bold">H</mi><mo>)</mo></mrow><mrow><mo>−</mo><mn>1</mn></mrow></msup><msup><mi mathvariant="bold">H</mi><mi>T</mi></msup><mi mathvariant="bold">W</mi><mi mathvariant="bold">r</mi></math></div>

<div class="nav-equation"><math display="block"><msubsup><mi mathvariant="bold">b</mi><mrow><mi>i</mi><mi>j</mi></mrow><mrow><mo>(</mo><mi>k</mi><mo>+</mo><mn>1</mn><mo>)</mo></mrow></msubsup><mo>=</mo><msubsup><mi mathvariant="bold">b</mi><mrow><mi>i</mi><mi>j</mi></mrow><mrow><mo>(</mo><mi>k</mi><mo>)</mo></mrow></msubsup><mo>+</mo><mrow><mi>Δ</mi><msub><mi mathvariant="bold">b</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub></mrow></math></div>

Each iteration uses the updated baseline to recompute the residuals and sensitivities. A unique correction requires enough independent constraints to resolve all three components.

## 4. Cooperative relative navigation

The aircraft form a triangle of directed baselines. In our example the target is the vector from UAV 0 to UAV 2. It must agree with the path from UAV 0 through UAV 1 to UAV 2.

<div class="nav-equation"><math display="block"><msub><mi mathvariant="bold">b</mi><mn>02</mn></msub><mo>=</mo><msub><mi mathvariant="bold">b</mi><mn>01</mn></msub><mo>+</mo><msub><mi mathvariant="bold">b</mi><mn>12</mn></msub></math></div>

<figure class="nav-plot nav-sketch">
<svg viewBox="0 0 480 222" role="img" aria-label="Baseline 02 follows the direct route. Baselines 01 and 12 connect the same endpoints through UAV 1." fill="currentColor"><path d="M58 170L240 47L422 170" fill="none" stroke="var(--cool)" stroke-width="2.8"/><path d="M58 170H422" stroke="var(--accent)" stroke-width="3"/><path d="M143 104l12 1-4 11M327 94l5 15-14 1" fill="none" stroke="var(--cool)" stroke-width="3"/><path d="M234 163l13 7-13 7" fill="none" stroke="var(--accent)" stroke-width="3"/><circle cx="58" cy="170" r="7" fill="currentColor"/><circle cx="240" cy="47" r="7" fill="currentColor"/><circle cx="422" cy="170" r="7" fill="currentColor"/><text x="58" y="203" text-anchor="middle">UAV 0</text><text x="240" y="27" text-anchor="middle">UAV 1</text><text x="422" y="203" text-anchor="middle">UAV 2</text><text x="115" y="98" text-anchor="middle">b₀₁</text><text x="365" y="98" text-anchor="middle">b₁₂</text><text x="240" y="154" text-anchor="middle">b₀₂</text></svg>
<figcaption>The direct baseline and the two links through UAV 1 describe the same displacement. Schematic geometry, independent of the simulated flight heights.</figcaption>
</figure>

1. **Pairwise estimation.** For each pair with sufficient observations, combine GNSS double differences and a direct UWB range to obtain an initial baseline estimate.
2. **Cooperative estimation.** Express the measurements involving the third UAV in terms of the linked baselines. A second WLS step uses these constraints to refine the target estimate, taking the uncertainty of the first-stage estimates into account.

This geometry lets a link contribute information even when the observations on that link alone cannot determine a complete 3D baseline.

## 5. Numerical simulation {#simulation}

### 5.1 Satellite visibility

We modelled three stationary UAVs at different heights among buildings. UAV 0 had an open view of the sky. UAV 2, deeper in the urban canyon, could observe only four satellites.

<figure class="nav-plot nav-skies">
<div class="nav-grid"><label class="nav-image"><input type="checkbox" aria-label="Enlarge or restore Skyplot for UAV 0 with 8 visible satellites."><img width="506" height="483" alt="Skyplot for UAV 0 with 8 visible satellites." loading="lazy"   Extracted: content/images/positioning/fig-2.png (27 KB) src="../images/positioning/fig-2.png"></label>
<label class="nav-image"><input type="checkbox" aria-label="Enlarge or restore Skyplot for UAV 1 with 6 visible satellites."><img width="535" height="506" alt="Skyplot for UAV 1 with 6 visible satellites." loading="lazy"   Extracted: content/images/positioning/fig-3.png (33.7 KB) src="../images/positioning/fig-3.png"></label>
<label class="nav-image"><input type="checkbox" aria-label="Enlarge or restore Skyplot for UAV 2 with 4 visible satellites."><img width="496" height="492" alt="Skyplot for UAV 2 with 4 visible satellites." loading="lazy"   Extracted: content/images/positioning/fig-4.png (33.1 KB) src="../images/positioning/fig-4.png"></label></div>
<figcaption>Red markers show visible satellites. The shaded portions of the sky are obstructed. Select a skyplot to enlarge it. Group presentation, slide 18.</figcaption>
</figure>

The four visible satellites for UAV 2 were concentrated near the zenith. Their vertical line-of-sight components were similar, so subtracting one satellite direction from another left little sensitivity to the vertical component of the baseline.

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

Comparing the first two estimates isolates the effect of direct ranging. Comparing the last two shows what the third aircraft adds once that range is already available.

## 6. Simulation results and analysis {#results}

### 6.1 Single-epoch results

We compared all three estimates with the same known baseline. The first three rows give absolute component errors. The last gives the length of the 3D error vector.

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

### 6.2 Why the north error increased

The largest change came from the vertical component. Adding the range cut the up error by 17.07 m, yet the north error rose by 0.82 m. Several combinations of north and up displacement can fit nearly the same distance. In this observation, the WLS solution moved much closer to the true height while moving slightly farther from the true north coordinate.

With the third UAV, the north error fell from 3.12 m to 0.94 m and the up error fell from 1.83 m to 0.45 m. The east error stayed at 1.10 m. The value of cooperation depended on which direction we examined.

## 7. Monte Carlo simulation and statistical analysis {#statistics}

We held the geometry fixed and repeated the simulation with 10,000 noise realisations. For each method, we plotted the empirical cumulative distribution function (CDF) of the absolute coordinate errors and the 3D error.

<div class="nav-equation"><math display="block"><msub><mover><mi>F</mi><mo>^</mo></mover><mi>E</mi></msub><mrow><mo>(</mo><mi>e</mi><mo>)</mo></mrow><mo>=</mo><mfrac><mn>1</mn><mi>N</mi></mfrac><munderover><mo>∑</mo><mrow><mi>k</mi><mo>=</mo><mn>1</mn></mrow><mi>N</mi></munderover><mn>1</mn><mrow><mo>(</mo><msub><mi>E</mi><mi>k</mi></msub><mo>≤</mo><mi>e</mi><mo>)</mo></mrow></math></div>

At a threshold <i>e</i>, the empirical CDF counts the fraction of trials with error at or below that threshold. To compare methods at a fixed probability, follow a horizontal line across the graph. The curve farther left reaches that probability at a smaller error. The horizontal axes use logarithmic scales.

<figure class="nav-plot ">
<div class="nav-grid"><label class="nav-image"><input type="checkbox" aria-label="Enlarge or restore East error distributions. The CRN curve lies mostly left of the other two."><img width="610" height="458" alt="East error distributions. The CRN curve lies mostly left of the other two." loading="lazy"   Extracted: content/images/positioning/fig-5.png (45.6 KB) src="../images/positioning/fig-5.png"></label>
<label class="nav-image"><input type="checkbox" aria-label="Enlarge or restore North error distributions. The range-assisted curves cross."><img width="632" height="458" alt="North error distributions. The range-assisted curves cross." loading="lazy"   Extracted: content/images/positioning/fig-6.png (43.9 KB) src="../images/positioning/fig-6.png"></label>
<label class="nav-image"><input type="checkbox" aria-label="Enlarge or restore Up error distributions. Direct ranging markedly reduces vertical errors."><img width="622" height="478" alt="Up error distributions. Direct ranging markedly reduces vertical errors." loading="lazy"   Extracted: content/images/positioning/fig-7.png (46.7 KB) src="../images/positioning/fig-7.png"></label>
<label class="nav-image"><input type="checkbox" aria-label="Enlarge or restore 3D error distributions. Both range-assisted methods improve on DD alone."><img width="626" height="483" alt="3D error distributions. Both range-assisted methods improve on DD alone." loading="lazy"   Extracted: content/images/positioning/fig-8.png (42 KB) src="../images/positioning/fig-8.png"></label></div>
<figcaption>Empirical CDFs for east, north, up and 3D errors. Each plot has its own horizontal scale. Select a plot to enlarge it. Group presentation, slide 22.</figcaption>
</figure>

Both range-assisted methods shifted the 3D error distribution substantially to the left of DD alone. The difference between DD + P2P and CRN was smaller. In the east component, the cooperative curve generally lay farther left. In the north component, the curves overlapped and DD + P2P sometimes reached the same probability at a lower error.

This distinction matters when specifying a navigation requirement. A formation that needs tight lateral separation may care more about the north or east error at a particular threshold than about the overall 3D error in a single observation.

## 8. Comparison with published research

We compared our selected epoch with the example from Shen et al. discussed in our presentation. The table uses the same simulation values as Section 6 throughout.

| Method | Published example | Our simulation |
| --- | ---: | ---: |
| DD only | 14.15 m | 19.08 m |
| DD + P2P | 2.58 m | 3.78 m |
| CRN | 1.76 m | 1.51 m |

*3D baseline error in metres. The published example is quoted from the comparison in slide 21. Our simulation column follows slides 19–20.*

Direct ranging accounted for the largest reduction in both examples. Cooperation then reduced the remaining error. The geometry and noise realisations differed, so the comparison supports a qualitative reproduction of the trend. The two final numbers alone cannot establish which implementation performs better.

## 9. Limitations and future work

- **Motion.** Moving aircraft change both satellite visibility and baseline orientation. A dynamic simulation could test how quickly the solution recovers after a link is lost.
- **Measurement bias.** Reflected and obstructed signals can introduce persistent errors that a Gaussian noise model misses. Biased observations would test how sensitive the estimator is to its weighting assumptions.
- **Solution availability.** With too few independent observations, a 3D solution may be unavailable. A useful follow-up would report the fraction of trials with a valid solution alongside the error distribution for solved trials.
- **Sensor fusion.** Inertial measurements, visual odometry or barometric height could provide information between satellite updates. Flight data would help establish how long the combined estimate remains reliable.

## 10. My involvement {#involvement}

### Numerical simulation and performance analysis

Our group reproduced the positioning framework in MATLAB. I analysed and presented the numerical results, comparing the three estimators with the published example and explaining the single-epoch errors and Monte Carlo distributions.

The north component was particularly useful in explaining our results. In the selected epoch, adding one range improved the 3D estimate while making the north estimate worse. Across repeated trials, the third aircraft also offered less consistent gains in the north direction than in the east. Explaining both observations required connecting the geometry of the measurement model to the statistics of the errors.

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
