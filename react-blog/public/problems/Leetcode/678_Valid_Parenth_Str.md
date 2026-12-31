---
topic: Leetcode 678. Valid Parenthesis String
created: 2026-10-04
updated: 2026-10-04
title: Valid Parenthesis String
title_slug: valid-parenthesis-string
id: 678
tags: ['String', 'Dynamic Programming', 'Greedy', 'Stack']
difficulty: Medium
---
[Leetcode 678. Valid Parenthesis String](https://leetcode.com/problems/valid-parenthesis-string)

Given a string of only '(', ')' and '\*', check if it can become a valid parenthesis str (vps)
'\*' can become a single '(' or ')' or empty str ''

Method 1, 3-way backtrack DFS
For each \*, split 3 choices as subtree, backtrack if not vps.
Time O(3^n), Space O(1)

Method 2, 2D DP
Naive approach in Method 1 can produce many repeated same subtrees
    => remember these subtree's results: remaining '(', ')' and '\*'
    => build a 2D DP matrix recording feasibility of s[i, j]
    => each DP cell depends on all left (s[i, 0 to j-1]) and all up (s[0 to i-1, j]) cells
Time O(n^3), Space O(n^2)

Method 3, stack & greedy
It seems we don't really need to decide for each '\*', and only consider those that makes the original brackets valid.
We can use a stack to preprocess the '(' and ')' only
    => If the original brackets are vps: Done
    => If not vps: remain in stack must be of form: [)))((]

First, prove that any '\*' after an unmatched '(' can turn into ')' to reduce 1 instance of '(':
1. 3 cases: (vps\*, (\*vps and (v\*ps.
    The first 2 cases are easy to prove, \* itself will match initial (
    3rd case requires recursive vps forms of vps\*vps and v\*ps, till (\*)
        => eventually the initial '(' can pair with some left-over ')'
2. In principle, once a later '\*' becomes ')':
    => the stack validation of vps plus a ')' anywhere will eventually leave a single ')'
    => it will always match the initial '('
And the above proof applies to matching a ')' with any prior '\*'
    => Thus we just need to match each ) with a prior \*, and each ( with later \*

For unmatched '(' (at bracket stack top), prior '(' always have more options of '\*'
    => the order of '\*' consumption doesn't matter, as long as resolving '(' from RIGHT to LEFT.
For unmatched ')' (now also at stack top), stack top ')' always have more options of '\*'
    => each ')' greedily matches with right-most accessible '\*' while processing ')' RIGHT to LEFT,
        in order to leave as many '\*' options for prior ')'
Thus use '\*' index stack, and always consumes stack top '\*' and try to match stack top '(' or ')'
Time O(n), Space O(n)

Method 4, 2-pointer & greedy, improved from Method 3
Notice that similarly, resolving unmatched ')' from LEFT to RIGHT also doesn't require ordered consumption of '\*'
    => resolve unmatched ')' on the way, using 2-pointer for current bracket idx and available '\*' idx
And as we did in Method 3, process s RIGHT to LEFT, resolving unmatched '(' with any/right-most '\*'
    => iterate s in reverse, use 2-pointer the same way
Time O(n), Space O(1)

```python
class Solution:

    # Method 3, stack & greedy
    def checkValidString(self, s: str) -> bool:
        # stack of (bracket, idx)
        stack = []
        # stack of '*' idx
        star = []
        for i, c in enumerate(s):
            if c == '*':
                star.append(i)
                continue
            # ')' matches stack top '(' and eliminate it
            if c == ')' and stack and stack[-1][1] == '(':
                stack.pop()
            else:
                stack.append((i, c))
        
        while stack and star:
            i, c = stack[-1]
            istar = star[-1]
            # stack top '(' has no right '*' to match, fail
            if c == '(' and istar < i:
                return False
            # stack top ')' never match '*' on its right
            if c == ')' and istar > i:
                star.pop()
                continue
            # top '(' matches a '*' on its right, or ')' matches a '*' on its left
            stack.pop()
            star.pop()
        # all remaining brackets should be resolved by some '*'
        return len(stack) == 0
```
