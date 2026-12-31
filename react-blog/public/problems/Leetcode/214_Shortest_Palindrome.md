---
topic: Leetcode 214. Shortest Palindrome
created: 2024-07-29
updated: 2025-03-30
title: Shortest Palindrome
title_slug: shortest-palindrome
id: 214
tags: ['String', 'Hash Function', 'String Matching', 'Rolling Hash']
difficulty: Hard
---
[Leetcode 214. Shortest Palindrome](https://leetcode.com/problems/shortest-palindrome)

Given a string, find the shortest palindrome that has the string as suffix.

Start from middle and to the left (because the answer can't be shorter than the string),
For current suffix, check if the remaining prefix's reversion is that suffix's prefix.

Can also use KMP.

```python
class Solution:
    def shortestPalindrome(self, s: str) -> str:
        limit = len(s) // 2
        for start in range(limit+1, -1, -1):
            # potential prefix repeats suffix
            left = s[:start][::-1]
            # potential prefix share 1 letter with suffix
            left1 = s[:start+1][::-1]
            right = s[start:]
            # check longer prefix first
            if right.startswith(left1):
                return right[1:][::-1] + right
            elif right.startswith(left):
                return right[::-1] + right
        return ''
```
