---
title: Basic AI Pathfinding Algorithms
date: 2024-10-02
course: AAE1001
courseName: Introduction to Artificial Intelligence and Data Analytics in Aerospace and Aviation Engineering
subtitle: A* and D* Pathfinding Algorithms
summary: Explored basic AI pathfinding in Python, comparing A* search and D* replanning on weighted grids.
homeSummary: Explored basic AI pathfinding in Python using A* and D* algorithms.
tags: Python, AI, Path planning, A* search, D* search
---

## Pathfinding algorithms

Basic AI pathfinding methods were explored in Python on a grid with obstacles and traversal costs.

| Algorithm | Principle |
| --- | --- |
| A* | Prioritises nodes using f(n) = g(n) + h(n), combining the accumulated path cost with an estimated remaining cost. |
| D* | Updates the path incrementally when obstacle information or traversal costs change, reusing previous search information where possible. |

Dijkstra's algorithm provides a useful conceptual reference: it expands nodes in order of accumulated cost, without a heuristic.

## Main differences

A* is useful for planning a route when the map and costs are known. D* is better suited to incremental replanning when the environment changes. The preferred method depends on whether the navigation problem is static or requires frequent path updates.
