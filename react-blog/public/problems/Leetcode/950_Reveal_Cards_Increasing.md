---
topic: Leetcode 950. Reveal Cards In Increasing Order
created: 2024-04-22
updated: 2026-09-01
title: Reveal Cards In Increasing Order
title_slug: reveal-cards-in-increasing-order
id: 950
tags: ['Array', 'Sorting', 'Simulation', 'Queue']
difficulty: Medium
---
[Leetcode 950. Reveal Cards In Increasing Order](https://leetcode.com/problems/reveal-cards-in-increasing-order)

Reveal a card, stash a card at the bottom.
Get the original order of the cards which gives increasing order of cards after such revealing operations.

Simulate the indices or using deque to get the final index order, and then reconstruct the original card order.

```python
from typing import List
class Solution:
    def deckRevealedIncreasing(self, deck: List[int]) -> List[int]:
        # 1. use deque to simulate the process till empty
        # 2. append to the end of deck index to simulate the process
        n = len(deck)
        res = []
        indices = [i for i in range(n)]
        i = 0
        while i < len(indices):
            if i % 2 == 0:
                res.append(indices[i])
            else:
                indices.append(indices[i])
            i += 1
        origin = sorted(zip(res, sorted(deck)))
        return [y for _, y in origin]
```
