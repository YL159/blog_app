---
topic: Leetcode 1606. Find Servers That Handled Most Number of Requests
created: 2026-11-09
updated: 2026-11-09
title: Find Servers That Handled Most Number of Requests
title_slug: find-servers-that-handled-most-number-of-requests
id: 1606
tags: ['Array', 'Heap (Priority Queue)', 'Simulation', 'Ordered Set']
difficulty: Hard
---
[Leetcode 1606. Find Servers That Handled Most Number of Requests](https://leetcode.com/problems/find-servers-that-handled-most-number-of-requests)

Given k servers of 0...k-1, and a list of tasks' arrival time and load
Tasks' arrival times are strictly increasing
When ith task arrives, rules are:
1. If all servers are busy, drop this task
2. If (i % k)th server is free, assign it with this task and operates load[i] time
3. If the above server is busy, assign it to the next free server on the right (cycle the server list)
Find the id list of servers that handled the most count of tasks

Maintain two min heaps for busy and free servers
Observations:
1. min heap of free server ids may have id < task would-be server (i % k) at heap top
    => released server with small id should be used "next round", thus shouldn't be at heap top
    => free heap not by server's true id
2. server assignment is cyclic
    => extend server id to the right infinite
    => tweak released server small id to id + k
        if virtual id >= task index i, push to free heap directly

Thus for each task i, free server heap top always has server virtual id >= i
Guarantees either assigned to (i % k) server, or next free server to the right

Time O(k + nlogk), Space O(max(n, k))

```python
import heapq

class Solution:
    def busiestServers(self, k: int, arrival: list[int], load: list[int]) -> list[int]:
        counts = [0] * k
        # busy heap of (end time, server idx)
        busy = []
        free = list(range(k)) # initial free array same as heapified
        for i in range(len(arrival)):
            t, l = arrival[i], load[i]
            while busy and busy[0][0] <= t:
                idx = heapq.heappop(busy)[1]
                # released server can be of any order, depending on end time
                # insert server id >= i, if smaller than i, add k to next round
                heapq.heappush(free, i+(idx-i)%k)
            
            # since i is always increasing, now every free server has virtual id >= i
            if free:
                idx = heapq.heappop(free)
                heapq.heappush(busy, (t+l, idx))
                counts[idx % k] += 1
        
        # record current max count, collect those max's server id
        res = []
        record = 1
        for i, c in enumerate(counts):
            if c == record:
                res.append(i)
            elif c > record:
                record = c
                res = [i]
        return res
```
