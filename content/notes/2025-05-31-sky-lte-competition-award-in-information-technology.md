---
title: Sky-LTE Competition Award in Information Technology
date: 2025-05-31
course: Competition
summary: Our team received Third Prize in Information Technology at the 11th Hong Kong University Students Innovation and Entrepreneurship Competition for presenting Sky-LTE, a UAV-mounted LTE localisation system for mountain rescue.
tags: Sky-LTE, Research communication, UAV localisation
---

## Award and project

The competition recognised our presentation of Sky-LTE, a UAV-based radio localisation system designed to narrow mountain search areas when terrestrial mobile coverage is limited. Carrying an integrated 0.8 kg USRP B210 and onboard computing payload on a DJI Matrice 350, the system combines Time of Arrival (ToA) ranging, Initial Time Synchronisation Procedure (ITSP) calibration and nonlinear least-squares estimation to converge to 5–9 m final error across four field trials.

## Contribution and reflection

Building on the research team’s prototype and recorded trials, I analysed the signal-to-position pipeline and four field error histories for the technical report and competition pitch.

1. **Choosing metrics that match operational reality.** In Trial 3, the transient error dipped near 2 m before settling near 6 m. Highlighting only the best instant makes a slide look sharper, but search-and-rescue teams act on where the estimate converges. Framing final-epoch accuracy (5–9 m) alongside trajectory behaviour made our technical argument more credible under questioning.
2. **Bridging subsystem details to mission value.** Preparing the presentation required translating low-level hardware and timing constraints (where a 10 ns clock offset maps to roughly 3 m of range error) into clear operational stakes for non-specialist judges—a useful lesson in structuring technical narratives around the core problem being solved.

## Supporting material

- [Technical analysis and field results](2025-05-31-uav-based-radio-localisation-for-mountain-rescue.html#results)
- [Team members and supervisors](2025-05-31-uav-based-radio-localisation-for-mountain-rescue.html#recognition)
- [University announcement](https://www.polyu.edu.hk/aae/news-and-events/news/2025/20250531_the-11th-innovation-and-entrepreneurship-competition/?sc_lang=en)
