---
title: When the shortest route costs more
course: AAE1001
date: 2024-10-02
summary: I varied cell costs in a Python grid to see how they changed the preferred route between two points.
tags: Python, Path planning, Weighted grids
keywords: A* search Route planning traversal cost AI and Data Analytics in Aerospace and Aviation Engineering
---

## What makes a route optimal?

On a grid with four possible moves per cell, a route with the fewest steps also minimises cost if every move costs one unit. I explored what happens when the cost depends on the cell being entered.

## A worked example

Consider a three-by-three grid. Start at the middle left and finish at the middle right. The centre cell costs 9 to enter. Every other cell costs 1, and the starting cell is free.

| Route | Moves | Total cost |
| --- | --- | --- |
| Cross the centre | Right, right | 9 + 1 = 10 |
| Go around the centre | Up, right, right, down | 1 + 1 + 1 + 1 = 4 |

This example illustrates the cost rule. It is separate from the original coursework data.

## Comparing routes in Python

For a path stored as a list of row and column pairs, the cost can be calculated by skipping the starting cell and adding the weights of the remaining cells.

```python
def path_cost(grid, path):
    return sum(grid[row][col] for row, col in path[1:])
```

Changing the centre cell cost to 3 makes the two routes equally expensive. Below that value, the direct route wins.
