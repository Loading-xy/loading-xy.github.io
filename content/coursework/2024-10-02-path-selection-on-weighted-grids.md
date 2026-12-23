---
title: Path Selection on Weighted Grids
date: 2024-10-02
course: AAE1001
courseName: Introduction to Artificial Intelligence and Data Analytics in Aerospace and Aviation Engineering
subtitle: Path Selection on Weighted Grids
summary: Using Python, I varied the cost of entering individual cells on a weighted grid. Comparing routes by step count and cumulative cost showed how the choice of objective changes the optimal path.
tags: Python, Path planning, Discrete optimisation
---

## Cost function

In a grid with four admissible directions and a uniform positive cost per move, minimising path length also minimises traversal cost. I used Python to examine how the preferred route changes when individual cells carry different weights.

For a path through cells v₀, …, vₙ, the total cost is the sum of the weights of v₁ through vₙ. The starting cell incurs no cost.

## Illustrative example

Consider a 3 × 3 grid with the start and destination at opposite ends of the middle row. The central cell costs 9 units to enter. All other cells cost 1 unit. This example illustrates the cost function independently of the original coursework data.

| Route | Sequence of moves | Total cost |
| --- | --- | --- |
| Direct | Right, right | 9 + 1 = 10 |
| Detour | Up, right, right, down | 1 + 1 + 1 + 1 = 4 |

## Implementation

The following function evaluates a path represented by an ordered list of row and column indices.

```python
def path_cost(grid, path):
    return sum(grid[row][col] for row, col in path[1:])
```

If the central weight is w, the direct route costs w + 1 and the detour costs 4. The routes have equal cost at w = 3. The detour is preferable for w > 3.
