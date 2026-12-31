---
topic: Leetcode 3041. Maximize Consecutive Elements in an Array After Modification
created: 2026-11-21
updated: 2026-11-21
title: Maximize Consecutive Elements in an Array After Modification
title_slug: maximize-consecutive-elements-in-an-array-after-modification
id: 3041
tags: ['Array', 'Dynamic Programming', 'Sorting']
difficulty: Hard
---
[Leetcode 3041. Maximize Consecutive Elements in an Array After Modification](https://leetcode.com/problems/maximize-consecutive-elements-in-an-array-after-modification)

Given an array of positive ints, each element can increase at most 1.
Then pick >= 1 elements and rearrange to a consecutive increasing sequence.
Find the max possible elements to pick.

Picking elements and rearrange doesn't involve original order
    => sort the numbers, always DP on larger elements creates fresh ends
Each # has [x, x+1] two posibilities
    => for each case, maintain its longest increasing seq record, that ends at x
What if encountering repeated x, the DP record of latter x may be different than immediate prev x
    => calculate DP for x at current index, and inherit prev record to preserve larger record length
e.g. [1, 1, 1, 2, 5]
    x, x+1  length record for x, x+1
1:  1, 2;   1, 1
1:  1, 2;   1, 2    (case '2' connects prev case '1', thus 1 + case '1' record = 2)
1:  1, 2;   1, 2    (same as prev 1, but also inherit best length for both cases)
2:  2, 3;   2, 3    (case '2' connects prev '1', and '3' connects prev '2', concat length accordingly)
5:  5, 6;   1, 1    (no match, base line length 1)
Result will be the max of all length records

Time O(nlogn), Space O(1)

```python
from typing import List

class Solution:
    def maxSelectedElements(self, nums: List[int]) -> int:
        nums.sort()
        # DP on each element's two cases, and their record length of increase subseq
        prev = [nums[0], nums[0]+1]
        length = [0, 0]
        res = 1
        for x in nums:
            lengthx = [1, 1]
            # determine x's length record
            if x == prev[0] + 1:
                lengthx[0] = length[0] + 1
            elif x == prev[1] + 1:
                lengthx[0] = length[1] + 1
            
            # determine x+1's length record
            if x == prev[0]:
                lengthx[1] = length[0] + 1
            elif x == prev[1]:
                lengthx[1] = length[1] + 1
            
            # x same as prev_x, can inherit prev longest increasing seq
            if x == prev[0]:
                lengthx = [max(lis) for lis in zip(lengthx, length)]
            
            length = lengthx
            prev = [x, x+1]
            res = max(res, *length)
        return res
```
