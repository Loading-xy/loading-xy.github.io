---
title: Search and Rescue System Based on Sky-LTE
date: 2025-05-31
summary: Our team tested a compact LTE base station for locating missing hikers beyond mobile coverage. In four field trials, the final position estimates were about 5–9 m from the known target.
tags: UAVs, LTE, Mountain rescue
featured: true
award: Third Prize in Information Technology, 11th Hong Kong University Students Innovation and Entrepreneurship Competition
url: https://www.polyu.edu.hk/aae/news-and-events/news/2025/20250531_the-11th-innovation-and-entrepreneurship-competition/?sc_lang=en
linkLabel: PolyU announcement
context: The Hong Kong Polytechnic University
subtitle: "**Third Prize** · 11th Hong Kong University Students Innovation and Entrepreneurship Competition"
---

How close could we get to a missing hiker’s location using a phone signal? In four prototype trials, the final position estimates fell roughly 5 to 9 metres from a known target.

## Finding a phone beyond mobile coverage

On a mountain trail, a hiker can lose mobile coverage just when rescuers need a location. Our team at PolyU proposed carrying a compact LTE base station on a small unmanned aircraft. The idea was to give a search team an estimated location to check on the ground.

We first needed to know how well the positioning method worked. A single distance measurement leaves many possible locations. As the receiver moves, each new observation helps narrow the possibilities. The prototype used signal timing to estimate distances and a least-squares calculation to find the position that best fit those measurements.

## Four field trials

The project team tested the prototype at Ngong Ping Campsite in Ma On Shan, Hong Kong. Each run used a different path and a target at a known location. We compared the estimated position with that reference point. The table shows how far apart they were at the beginning and end of each recorded error trace.

| Trial | Time shown (s) | First error (m) | Final error (m) |
| --- | ---: | ---: | ---: |
| 1 | 30–115 | 19 | 5 |
| 2 | 10–32 | 53 | 9 |
| 3 | 5–146 | 33 | 6 |
| 4 | 60–232 | 20 | 6 |

*Approximate readings from the four positioning-error plots in the team report, §4.3. Times refer to the first and last plotted samples. Each run covers a different interval.*

## What the endpoints miss

All four trials ended with a smaller error than they started with. The path to that result varied. In Trial 1 the error rose from about 19 m to 28 m before dropping to about 5 m. In Trial 3 it fell to roughly 2 m around the 40-second mark, then rose again. Reporting only the best reading would give a misleading impression of how stable the estimate was.

These trials support further testing of the positioning method. The 5–9 m range describes four final readings. It does not establish average accuracy across terrain or the time needed to find a person. A useful next test would repeat the same route under different conditions and measure how long the estimate stays within a chosen search radius.

## Competition result

Our four-person team received Third Prize in a field of 44 teams. PolyU published the [award announcement](https://www.polyu.edu.hk/aae/news-and-events/news/2025/20250531_the-11th-innovation-and-entrepreneurship-competition/?sc_lang=en) on 31 May 2025.

---

**Team**   Sijia Li, Yinhao Xu, Xiao Li and Sumfu Samuel Siu  
**Supervisors**   Prof. Kam Hung Ng and Prof. Bing Xu  
Department of Aeronautical and Aviation Engineering, PolyU

**Project materials**   *Rescue System Based on SkyLTE*, §§4.1–4.4, and the project update of 24 January 2025, slides 17–24. This article summarizes the competition work and its experimental limits.
