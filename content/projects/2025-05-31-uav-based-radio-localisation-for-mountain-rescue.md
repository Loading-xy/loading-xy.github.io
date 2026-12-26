---
title: UAV-Based Radio Localisation for Mountain Rescue
date: 2025-05-31
summary: Sky-LTE uses a UAV-mounted LTE base station to estimate a mobile phone’s position in areas with limited terrestrial coverage. Our team participated in the Sky-LTE project through technical analysis and competition presentation, receiving Third Prize in Information Technology. Final position errors ranged from approximately 5 to 9 m and were lower than the initial errors in all four trials. Evaluating full error trajectories further demonstrates why final-epoch error, rather than transient minimum error, is the reliable operational metric for narrowing mountain search areas.
homeSummary: Participated in the Sky-LTE mountain rescue localisation project, which earned Third Prize in a university innovation competition.
tags: UAV, LTE, Wireless Positioning, Least Squares, Search and Rescue
keywords: SkyLTE Sky LTE mountain rescue technical analysis research dissemination presentation competition time of arrival ToA ITSP GNSS positioning error pseudorange DJI Matrice 350 USRP PolyU
featured: true
award: Third Prize in Information Technology, 11th Hong Kong University Students Innovation and Entrepreneurship Competition
url: https://www.polyu.edu.hk/aae/news-and-events/news/2025/20250531_the-11th-innovation-and-entrepreneurship-competition/?sc_lang=en
linkLabel: PolyU announcement
context: The Hong Kong Polytechnic University
---

## 1. Scope of the study

Sky-LTE estimates the position of a mobile phone from radio measurements collected by a moving unmanned aerial vehicle (UAV). The aircraft carries a lightweight LTE base station. The intended application is to narrow the search area for a missing hiker when terrestrial coverage is limited.

Our team participated in the Sky-LTE project through technical analysis of the localisation pipeline and presentation at the 11th Hong Kong University Students Innovation and Entrepreneurship Competition, where we received Third Prize in Information Technology.

[Contribution](#involvement) · [Field results](#results)

<figure class="sky-photos">
<div><label class="sky-view" style="--native:581px"><input type="checkbox" aria-label="Enlarge aircraft image"><img width="581" height="387" alt="DJI Matrice 350 with the Sky-LTE base station and antennas mounted above the airframe."   Extracted: content/images/sky-lte/fig-1.webp (33.2 KB) src="../images/sky-lte/fig-1.webp"></label></div>
<figcaption>The Sky-LTE payload mounted on a DJI Matrice 350. Project report, §4.1.</figcaption>
</figure>

## 2. Operational context

Steep terrain and dense vegetation can restrict communications in mountainous areas of Hong Kong. The coverage maps below illustrate the spatial variability of recorded terrestrial service across Hong Kong’s mountainous terrain, motivating an airborne base-station approach.

A single range measurement constrains the distance between the UAV and the phone. Observations from several positions along a flight path provide additional geometric constraints on the location of a stationary target.

<figure class="sky-photos">
<div><label class="sky-view" style="--native:623px"><input type="checkbox" aria-label="Enlarge smartone image"><img width="623" height="277" alt="Hong Kong network coverage recorded by nPerf for SmarTone." loading="lazy"   Extracted: content/images/sky-lte/fig-2.webp (45 KB) src="../images/sky-lte/fig-2.webp"></label>
<label class="sky-view" style="--native:639px"><input type="checkbox" aria-label="Enlarge china mobile image"><img width="639" height="277" alt="Hong Kong network coverage recorded by nPerf for China Mobile Hong Kong." loading="lazy"   Extracted: content/images/sky-lte/fig-3.webp (45.7 KB) src="../images/sky-lte/fig-3.webp"></label>
<label class="sky-view" style="--native:627px"><input type="checkbox" aria-label="Enlarge three image"><img width="627" height="278" alt="Hong Kong network coverage recorded by nPerf for 3 Hong Kong." loading="lazy"   Extracted: content/images/sky-lte/fig-4.webp (41.9 KB) src="../images/sky-lte/fig-4.webp"></label>
<label class="sky-view" style="--native:635px"><input type="checkbox" aria-label="Enlarge csl image"><img width="635" height="281" alt="Hong Kong network coverage recorded by nPerf for CSL." loading="lazy"   Extracted: content/images/sky-lte/fig-5.webp (53.4 KB) src="../images/sky-lte/fig-5.webp"></label></div>
<figcaption>Coverage maps reproduced from the project report, §1.2. In reading order, the operators are SmarTone, China Mobile Hong Kong, 3 Hong Kong and CSL. These nPerf maps show crowd-sourced measurement coverage across terrain.</figcaption>
</figure>

## 3. System architecture

### 3.1 Hardware integration

The initial prototype combined antennas and a Universal Software Radio Peripheral (USRP) with an external computer for signal processing and position estimation. The integrated payload housed the radio and computer in a single unit suitable for airborne deployment.

| Component | Specification | Function |
| --- | --- | --- |
| UAV platform | DJI Matrice 350 | Carries the base station |
| Software radio | USRP B210 | Acquires radio signals |
| Onboard computer | Intel NUC 8565U | Processes signals and estimates position |
| Integrated base station | Approx. 0.8 kg | Combines radio and computing hardware |

<figure class="sky-photos">
<div><label class="sky-view" style="--native:605px"><input type="checkbox" aria-label="Enlarge prototype image"><img width="605" height="380" alt="The original prototype with an external computer, software radio and GPS antennas." loading="lazy"   Extracted: content/images/sky-lte/fig-6.webp (88.7 KB) src="../images/sky-lte/fig-6.webp"></label>
<label class="sky-view" style="--native:573px"><input type="checkbox" aria-label="Enlarge base station image"><img width="573" height="479" alt="The compact base station with the USRP above the Intel computer." loading="lazy"   Extracted: content/images/sky-lte/fig-7.webp (40.1 KB) src="../images/sky-lte/fig-7.webp"></label></div>
<figcaption>The experimental setup and the integrated 0.8 kg base station. Project report, §4.1.</figcaption>
</figure>

### 3.2 Real-time monitoring

The monitoring interface displays the receiver trajectory and successive target estimates. The known phone position serves as a reference for calculating the positioning error during each trial.

<figure class="sky-photos">
<div><label class="sky-view" style="--native:553px"><input type="checkbox" aria-label="Enlarge monitor image"><img width="553" height="325" alt="Map of the receiver path alongside the reference position, estimated position, positioning error and measured distance." loading="lazy"   Extracted: content/images/sky-lte/fig-8.webp (17.4 KB) src="../images/sky-lte/fig-8.webp"></label></div>
<figcaption>The monitoring interface displays the receiver path in red and updates the position estimate as measurements arrive. Project report, §4.2.</figcaption>
</figure>

## 4. Position estimation

### 4.1 Time of arrival (ToA)

Satellite navigation provides the receiver coordinates at each observation. Under ideal synchronisation, multiplying propagation time by the speed of light yields the geometric range.

<div class="sky-eq"><math display="block" aria-label="Distance equals the speed of light times the signal travel time."><msub><mi>d</mi><mi>i</mi></msub><mo>=</mo><mi>c</mi><mi>Δ</mi><msub><mi>t</mi><mi>i</mi></msub></math></div>

Here, dᵢ denotes the range at observation i, c the speed of light and Δtᵢ the propagation time. A single range defines a sphere of possible target positions centred on the receiver.

### 4.2 Time synchronisation

A timing offset of 10 ns introduces approximately 3 m of range error. The Initial Time Synchronisation Procedure (ITSP) reduces timing discrepancies before position estimation.

<div class="sky-eq"><math display="block" aria-label="Range error equals the speed of light times the timing error."><mi>Δ</mi><mi>d</mi><mo>=</mo><mi>c</mi><mi>Δ</mi><mi>t</mi></math></div>

### 4.3 Least squares estimation

Measurement noise, residual timing offsets and propagation effects can produce inconsistent range estimates. The following formulation assumes a stationary phone and known receiver coordinates.

<figure class="sky-geometry">
<svg viewBox="0 0 560 280" role="img" aria-labelledby="sky-geo-title sky-geo-desc">
<title id="sky-geo-title">One phone, three receiver positions</title>
<desc id="sky-geo-desc">A schematic top view. A UAV travels from A to B to C. Three dashed lines show the distances to the same phone.</desc>
<g fill="none" stroke="var(--line)" stroke-width="1" opacity=".55">
<path d="M20 42H540 M20 92H540 M20 142H540 M20 192H540 M20 242H540 M60 20V260 M115 20V260 M170 20V260 M225 20V260 M280 20V260 M335 20V260 M390 20V260 M445 20V260 M500 20V260"/>
</g>
<g fill="none" stroke="var(--cool)" stroke-width="3">
<path d="M43 197 Q55 168 68 151 C115 81 190 42 280 42 C365 42 435 75 488 137 Q503 155 514 186"/>
<path d="M156.80 62.96l12 2-7 11M406.37 63.52l6 11-13 1" stroke-linejoin="round"/>
</g>
<path d="M68 151L268 213L488 137M280 42L268 213" fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="7 6"/>
<g fill="var(--cool)" stroke="var(--paper)" stroke-width="3">
<circle cx="68" cy="151" r="8"/><circle cx="280" cy="42" r="8"/><circle cx="488" cy="137" r="8"/>
</g>
<g fill="currentColor" font-size="22" text-anchor="middle">
<text x="47" y="144">A</text><text x="280" y="23">B</text><text x="511" y="130">C</text>
<text x="268" y="253">Phone</text>
</g>
<g fill="var(--accent)" font-style="italic" font-size="22">
<text x="151" y="168">d₁</text><text x="287" y="130">d₂</text><text x="364" y="164">d₃</text>
</g>
<circle cx="268" cy="213" r="13" stroke="var(--accent)" fill="var(--paper)" stroke-width="2"/>
<circle cx="268" cy="213" r="6" fill="var(--accent)"/>
</svg>
<figcaption>Plan view of a hypothetical flight. The solid curve shows a single receiver moving through A, B and C. Each dashed line represents a range to the same stationary phone. Distances are illustrative.</figcaption>
</figure>
<p>After timing corrections, each measured range can be written as a geometric distance plus a residual error.</p>
<div class="sky-eq sky-range">
<math display="block" aria-label="Measured range equals the three-dimensional distance from the receiver to the target plus residual error.">
<msub><mi>ρ</mi><mi>i</mi></msub><mo>=</mo>
<msqrt>
<msup><mrow><mo>(</mo><mi>x</mi><mo>−</mo><msub><mi>x</mi><mi>i</mi></msub><mo>)</mo></mrow><mn>2</mn></msup><mo>+</mo>
<msup><mrow><mo>(</mo><mi>y</mi><mo>−</mo><msub><mi>y</mi><mi>i</mi></msub><mo>)</mo></mrow><mn>2</mn></msup><mo>+</mo>
<msup><mrow><mo>(</mo><mi>z</mi><mo>−</mo><msub><mi>z</mi><mi>i</mi></msub><mo>)</mo></mrow><mn>2</mn></msup>
</msqrt><mo>+</mo><msub><mi>ε</mi><mi>i</mi></msub>
</math>
</div>
<p>The phone’s unknown coordinates are <i>(x, y, z)</i>. At observation <i>i</i>, the receiver is at <strong>p</strong><sub>i</sub> = (<i>x</i><sub>i</sub>, <i>y</i><sub>i</sub>, <i>z</i><sub>i</sub>). The measured range is ρ<sub>i</sub> and the residual error is ε<sub>i</sub>.</p>
<p>Least squares selects the position that minimises the sum of squared differences between measured and predicted ranges over all <i>N</i> observations.</p>
<div class="sky-eq sky-fit">
<math display="block" aria-label="The estimated target position minimises the sum of squared range residuals over all observations.">
<mover accent="true"><mi mathvariant="bold">x</mi><mo>^</mo></mover><mo>=</mo>
<munder><mrow><mi>arg</mi><mspace width="0.16em"/><mi>min</mi></mrow><mi mathvariant="bold">x</mi></munder>
<munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>N</mi></munderover>
<msup><mrow><mo>(</mo><msub><mi>ρ</mi><mi>i</mi></msub><mo>−</mo><mo>‖</mo><mi mathvariant="bold">x</mi><mo>−</mo><msub><mi mathvariant="bold">p</mi><mi>i</mi></msub><mo>‖</mo><mo>)</mo></mrow><mn>2</mn></msup>
</math>
</div>

The spatial distribution of receiver positions affects the conditioning of the estimation problem. Closely spaced observations along a nearly straight path can provide little independent information about displacement perpendicular to that path.

## 5. Analysis of field trials {#results}

The project included four field trials with different receiver trajectories. We examined three records for each trial.

- **Receiver trajectory.** The map shows the base station’s path in red, the known target position in blue and the estimated position in green.
- **Pseudorange.** The upper graph compares the estimated distance with the reference distance as the receiver moves.
- **Positioning error.** The lower graph shows the distance between the estimated and known target positions over time.

### 5.1 Experimental results

| Experiment | First error | Final error |
| --- | ---: | ---: |
| 1 | ≈ 19 m | ≈ 5 m |
| 2 | ≈ 53 m | ≈ 9 m |
| 3 | ≈ 33 m | ≈ 6 m |
| 4 | ≈ 20 m | ≈ 6 m |

*Approximate readings at the first and last points of each positioning error curve in §4.3 of the project report. The four traces cover different time intervals.*

Expand each experiment to see its original plots. Select a plot to enlarge it. On a small screen, scroll across the plot to see both graphs.

<div class="sky-trials">
<details open>
<summary>Experiment 1 · 19 → 5 m</summary>
<figure class="sky-photos">
<div><label class="sky-view" style="--native:1055px"><input type="checkbox" aria-label="Enlarge trial 1 image"><img width="1055" height="404" alt="Experiment 1 trajectory, pseudorange and positioning error. The error rose to about 28 m before falling to 5 m." loading="lazy"   Extracted: content/images/sky-lte/fig-9.webp (45.5 KB) src="../images/sky-lte/fig-9.webp"></label></div>
<figcaption>The error rose to about 28 m before falling to 5 m.</figcaption>
</figure>
</details>
<details>
<summary>Experiment 2 · 53 → 9 m</summary>
<figure class="sky-photos">
<div><label class="sky-view" style="--native:1076px"><input type="checkbox" aria-label="Enlarge trial 2 image"><img width="1076" height="416" alt="Experiment 2 trajectory, pseudorange and positioning error. The error fell sharply at about 20 s and then stayed near 9 m." loading="lazy"   Extracted: content/images/sky-lte/fig-10.webp (40.9 KB) src="../images/sky-lte/fig-10.webp"></label></div>
<figcaption>The error fell sharply at about 20 s and then stayed near 9 m.</figcaption>
</figure>
</details>
<details>
<summary>Experiment 3 · 33 → 6 m</summary>
<figure class="sky-photos">
<div><label class="sky-view" style="--native:1089px"><input type="checkbox" aria-label="Enlarge trial 3 image"><img width="1089" height="418" alt="Experiment 3 trajectory, pseudorange and positioning error. The error reached about 2 m near 40 s and ended near 6 m." loading="lazy"   Extracted: content/images/sky-lte/fig-11.webp (45.7 KB) src="../images/sky-lte/fig-11.webp"></label></div>
<figcaption>The error reached about 2 m near 40 s and ended near 6 m.</figcaption>
</figure>
</details>
<details>
<summary>Experiment 4 · 20 → 6 m</summary>
<figure class="sky-photos">
<div><label class="sky-view" style="--native:1085px"><input type="checkbox" aria-label="Enlarge trial 4 image"><img width="1085" height="423" alt="Experiment 4 trajectory, pseudorange and positioning error. The error fell from about 20 m to 6 m, with a brief rise near 100 s." loading="lazy"   Extracted: content/images/sky-lte/fig-12.webp (56.6 KB) src="../images/sky-lte/fig-12.webp"></label></div>
<figcaption>The error fell from about 20 m to 6 m, with a brief rise near 100 s.</figcaption>
</figure>
</details>
</div>

### 5.2 Discussion

Final position errors converged to approximately 5–9 m across all four trials, consistently outperforming initial estimates (19–53 m) and narrowing the effective search area to a practical rescue radius.

In Trial 3, the error dipped to approximately 2 m at 40 s before settling near 6 m; reporting final-epoch convergence alongside trajectory behaviour therefore provides a more operationally faithful benchmark than transient minimum error.

Extending these four field geometries with repeated flights across controlled terrain and propagation conditions will further characterise the full error distribution.

## 6. Project contribution {#involvement}

Contributions included technical analysis of the system architecture and localisation workflow, interpretation of field-trial positioning errors, and preparation of the competition report and presentation.

## References

1. *Rescue System Based on SkyLTE*. Project technical report, 2025. Source of the network maps, hardware photographs, monitoring interface and field plots.
2. Shamaei, K., Khalife, J., & Kassas, Z. M. (2018). [Exploiting LTE Signals for Navigation: Theory to Implementation](https://doi.org/10.1109/TWC.2018.2789882). *IEEE Transactions on Wireless Communications*, 17(4), 2173–2189.
3. Cheung, K. W., So, H. C., Ma, W. K., & Chan, Y. T. (2006). [A Constrained Least Squares Approach to Mobile Positioning: Algorithms and Optimality](https://doi.org/10.1155/ASP/2006/20858). *EURASIP Journal on Advances in Signal Processing*.
4. Deng, P., & Fan, P. Z. (2000). [An AOA Assisted TOA Positioning System](https://doi.org/10.1109/ICCT.2000.890944). *International Conference on Communication Technology*, 1501–1504.

<style>
/* Sky-LTE project figures and native equations */
.sky-photos > div {
  display: grid;
  grid-template-columns: repeat(2,minmax(0,1fr));
  align-items: center;
  gap: 12px;
}
.sky-photos .sky-view:only-child { grid-column: 1 / -1 }
.sky-view { display: block; overflow: auto; position: relative; max-width: 100%; cursor: zoom-in }
.sky-view input { position:absolute; width:1px; height:1px; opacity:0 }
.sky-view:focus-within { outline: 2px solid var(--accent); outline-offset: 2px }
.sky-view:has(:checked) { grid-column: 1 / -1; cursor: zoom-out }
.sky-view input:checked + img { width:auto; min-width:100%; max-width:none }
.sky-photos img { display: block; width: 100%; height: auto; margin:auto }
.sky-photos .sky-view:only-child img { max-width:var(--native) }
.sky-photos .sky-view:only-child input:checked + img {max-width:none}
.sky-photos figcaption, .sky-geometry figcaption { max-width: 80ch }
.sky-geometry { border-block: 1px solid var(--line); padding-block: 16px 4px }
.sky-geometry svg { max-width: 600px; margin: auto }
.sky-eq { overflow-x: auto; padding: .8em 0; font-size: 1.25em }
.sky-eq math { margin: 0 auto; width: max-content; font-family: "Cambria Math", "STIX Two Math", math }
.sky-fit { border-left: 3px solid var(--accent); background: var(--tint) }
.sky-trials { border-top: 1px solid var(--line) }
.sky-trials details { border-bottom: 1px solid var(--line) }
.sky-trials summary { padding: 12px 0; color: var(--accent); font: 18px/1.45 var(--serif); cursor: pointer }
.sky-trials summary:hover { text-decoration: underline; text-underline-offset: .2em }
.sky-trials figure { margin: 4px 0 16px }
article:has(.sky-trials) h2 { scroll-margin-top: 1em }
article:has(.sky-trials) h3 + .table-wrap { margin-top: .8em }
article:has(.sky-trials) ol { padding-left: 1.35em; font-size: .9em; color: var(--gray) }
article:has(.sky-trials) li + li { margin-top: .55em }
article:has(.sky-trials) table[aria-label="3.1 Hardware integration"] :is(th,td) { text-align: left; overflow-wrap: anywhere }
article:has(.sky-trials) table[aria-label="3.1 Hardware integration"] td:last-child { color: var(--ink); font-weight: normal }
@media(max-width: 560px) {
  .sky-photos > div { grid-template-columns: minmax(0,1fr) }
  .sky-eq { font-size: clamp(16px,5vw,21px) }
  .sky-range { font-size: clamp(12px,3.6vw,19px) }
  .sky-trials summary { font-size: 17px }
}
@media print {
  .sky-photos, .sky-geometry, .sky-eq, .sky-trials details { break-inside: avoid }
  .sky-trials details::details-content { content-visibility: visible }
}
</style>
