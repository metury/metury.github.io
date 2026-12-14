---
year: 2026
day: 12
title: Unfathomable Workshop
language: python
summary: Collapse recursive rooms into shortest-path costs between outer doorways instead of materializing the full grid.
---

Expanding the entire recursive grid is too large to build directly, so I compute shortest paths between doorways per room and combine those costs across levels.

```python
def solve(grid: list[str]) -> int:
    # Your solution here
    return 0
```
