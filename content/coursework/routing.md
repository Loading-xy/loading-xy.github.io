---
title: Route planning on a weighted grid
date: 2024
course: AAE1001
summary: Our group compared A*, D* and LQR-RRT*. In this interactive version of the A* exercise, you can change the cost of crossing a grid and see when a detour becomes cheaper.
tags: Python, A* search, Path planning
keywords: artificial intelligence data analytics D* LQR-RRT*
context: AI and Data Analytics in Aerospace and Aviation Engineering
subtitle: Group comparison · Python path planning exercise
---

What would make a four-step detour worthwhile? Our Python exercise gave some grid cells a higher cost. That small change separates the shortest route from the least expensive one.

## Revisiting the exercise

Our group compared A*, D* and LQR-RRT* on a shared scenario. For this example I focus on the A* exercise. Each move goes one cell north, south, east or west. Entering an ordinary cell costs one unit. The shaded cells start at 1.5 units, the multiplier used in the Python exercise.

<!-- figure: routing -->

_Interactive reconstruction on a new grid. The shaded region is traversable. The line shows an A* solution at the selected cost._

## Where the route changes

The direct route crosses seven shaded cells and seven ordinary cells. At a cost of 1.5 per shaded cell, its total is 17.5. Going around takes 18 ordinary steps. Raise the multiplier to 1.6 and the direct route costs 18.2, so the detour wins.

A* ranks each candidate by the cost so far plus a lower bound on the remaining cost. In this four-way grid, the horizontal and vertical distances add up to the smallest possible number of moves. Since every move costs at least one unit, that sum is a valid lower bound throughout the slider range.

The cost units here are illustrative. Estimating energy consumption on a real aircraft would require a model of the aircraft and the flight conditions.

---

PolyU · Aviation Engineering · 2024/25 Programme Requirement Document  
[AAE1001 · B-1 to B-4](https://www.polyu.edu.hk/aae/-/media/department/aae/programme/ae-scheme/ae-scheme-prd-2024-25_20240905.pdf#page=70)
