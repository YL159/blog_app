---
topic: Leetcode 3331. Find Subtree Sizes After Changes
created: 2026-11-20
updated: 2026-11-20
title: Find Subtree Sizes After Changes
title_slug: find-subtree-sizes-after-changes
id: 3331
tags: ['Array', 'String', 'Hash Table', 'Depth-First Search', 'Tree']
difficulty: Medium
---
[Leetcode 3331. Find Subtree Sizes After Changes](https://leetcode.com/problems/find-subtree-sizes-after-changes)

For a tree rooted at node 0, where each node is assigned a letter
Simultaneously for all nodes:
    If there is a closest ancestor node with the same letter as this node
        Graft this node subtree to that ancestor
    Do nothing if no such ancestor node
Find subtree node count for each node after the operations.

Since each node's node count may change
    => post order traversal to collect valid subtrees' node counts
Post order traversal is also a DFS
    => along the path, record each node's nearest same-letter ancestor
    => use stack for same-letter ancestor back-track

Thus build the tree using dict
Then recursive post order traversal on each node
    collect valid subtree's node count
    grafted subtree's node count adds to its new ancestor's record

Time O(n), Space O(n)

```python
from typing import List
import collections

class Solution:
    def findSubtreeSizes(self, parent: List[int], s: str) -> List[int]:
        tree = collections.defaultdict(list)
        for i, p in enumerate(parent):
            tree[p].append(i)

        res = [1] * len(parent)
        # record current path's {letter: [stack of node id from root to leaf]}
        # can also be an array length 26
        book = collections.defaultdict(list)

        # find root node count after post-order operations
        def post_order(root: int) -> int:
            book[s[root]].append(root)

            for child in tree[root]:
                c = s[child]
                count = post_order(child)
                if book[c]:
                    res[book[c][-1]] += count
                else:
                    res[root] += count
            
            book[s[root]].pop()
            return res[root]

        post_order(0)
        return res
```
