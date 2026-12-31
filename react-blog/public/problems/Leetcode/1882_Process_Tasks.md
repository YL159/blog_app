---
topic: Leetcode 1882. Process Tasks Using Servers
created: 2026-11-08
updated: 2026-11-09
title: Process Tasks Using Servers
title_slug: process-tasks-using-servers
id: 1882
tags: ['Array', 'Heap (Priority Queue)']
difficulty: Medium
---
[Leetcode 1882. Process Tasks Using Servers](https://leetcode.com/problems/process-tasks-using-servers)

Given a server list of their weights, and a task list of processing time of each task
At time j, task[j] appended to task queue:
    If there are free servers, the task runs on the server with smallest weight
    If no free servers, wait until next server available.
        If several server available, waiting tasks executes by queue order, and follow server weight rule
Find each task's server id

Maintain two min heaps of free and busy server:
    Free server heap: by (server weight, server idx)
    Busy server heap: by (release time, server idx)
Also use task queue for insert and execution order

Each task's enqueuing time, and server release time when all tasks are waiting, are important:
    Resolve heap status at each crucial moment
After enqueuing all tasks, resolve task in queue

Time O(tlogs), Space O(max(s, t))

```python
import heapq
import collections

class Solution:
    def assignTasks(self, servers: list[int], tasks: list[int]) -> list[int]:
        # available server heap (server weight, server idx)
        avail_hp = [(w, i) for i, w in enumerate(servers)]
        heapq.heapify(avail_hp)
        # busy servers heap (release time, server idx)
        busy_hp = []
        # task queue
        que = collections.deque()
        res = [0] * len(tasks)

        # helper function to resolve heaps' states at time t
        def resolve_time(t: int) -> None:
            while busy_hp and busy_hp[0][0] <= t:
                _, idx = heapq.heappop(busy_hp)
                heapq.heappush(avail_hp, (servers[idx], idx))
            while avail_hp and que:
                _, idx = heapq.heappop(avail_hp)
                j, tj = que.popleft()
                res[j] = idx
                heapq.heappush(busy_hp, (t + tj, idx))

        # resolve at each enqueue time j of the tasks
        for j, w in enumerate(tasks):
            que.append((j, w))
            resolve_time(j)
        
        # if que is not empty, avail_hp must be empty
        while que:
            # resolve the time t of next would-be free server
            t = busy_hp[0][0]
            resolve_time(t)
        
        return res
```
