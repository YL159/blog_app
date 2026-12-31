---
topic: Leetcode 1569. Number of Ways to Reorder Array to Get Same BST
created: 2026-10-17
updated: 2026-10-17
title: Number of Ways to Reorder Array to Get Same BST
title_slug: number-of-ways-to-reorder-array-to-get-same-bst
id: 1569
tags: ['Array', 'Math', 'Dynamic Programming', 'Tree', 'Binary Tree', 'Union-Find', 'Divide and Conquer', 'Combinatorics', 'Memoization', 'Binary Search Tree']
difficulty: Hard
---
[Leetcode 1569. Number of Ways to Reorder Array to Get Same BST](https://leetcode.com/problems/number-of-ways-to-reorder-array-to-get-same-bst)

Given an int array of [1...n] permutation
take array # from left to right and insert into an empty BST
Find count of other such arrays, that produce the same BST using this insertion rule.

e.g. nums = [3,4,5,1,2]
Output: 5
Explanation: The following 5 arrays will yield the same BST: 
[3,1,2,4,5], [3,1,4,2,5], [3,1,4,5,2], [3,4,1,2,5], [3,4,1,5,2]
  3
 / \
1   4
 \\   \
  2   5

Observation:
1. nums is of the form [root,l,l,r,r,l,r...], since it forms BST, l < root < r
    => identify left & right subtree elements and their sequence
    => potentially use divide & conquer to resolve subtree structure
2. Within each subtree, root must be the first to insert, and then must be its direct children layers
    because inserting descendents before root will bring them up to their ancestors' levels
e.g. root = 3, right subtree [4,5] are inserted
    if insert 2 now, 2 will become root(3) left child, instead of original 1 as left child
    => while working with divide & conquer, always put current root before any left & right subtree
3. Suppose the sequence of left subtree nodes are settled, the sequence should choose some slots after root
    => combination of (l+r) choose l

So suppose left subtree has l nodes, and its internal valid permutation is lc
    => for right subtree r nodes with rc permunation
    => total permutation is (l+r choose l) \* lc \* rc for this tree
repeate this process for all subtrees
But final result is above minus 1, account for original nums

Time O(nlogn) if the tree is not skewed and math.comb takes O(1) time
    or O(n^3) if the tree deforms to linked list, and math.comb takes O(n) time
Space O(n) for each call stack

```python
import math
from typing import List

class Solution:
    def numOfWays(self, nums: List[int]) -> int:
        mod = 10**9 + 7

        def countWays(arr: List[int]) -> int:
            if len(arr) <= 1:
                return 1
            root = arr[0]
            left = []
            right = []
            # find subtree elements in original sequence
            for i in range(1, len(arr)):
                if arr[i] < root:
                    left.append(arr[i])
                else:
                    right.append(arr[i])
            l = len(left)
            lc = countWays(left)
            r = len(right)
            rc = countWays(right)
            # put together subtree results for current tree result
            return math.comb(l+r, l) * lc * rc % mod

        return countWays(nums) - 1
```
