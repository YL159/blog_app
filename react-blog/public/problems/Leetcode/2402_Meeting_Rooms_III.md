---
topic: Leetcode 2402. Meeting Rooms III
created: 2026-11-08
updated: 2026-11-09
title: Meeting Rooms III
title_slug: meeting-rooms-iii
id: 2402
tags: ['Array', 'Hash Table', 'Sorting', 'Heap (Priority Queue)', 'Simulation']
difficulty: Hard
---
[Leetcode 2402. Meeting Rooms III](https://leetcode.com/problems/meeting-rooms-iii)

Given n meeting rooms 0...n-1, and meetings array of (start, end), with rules:
1. A meeting takes place in unused room of smallest index
2. If no room available, delay this meeting till a room is free
3. If multiple delayed meeting, the meeting with earlier original start time will take the room
Find the room that holds the most meetings, any of such is ok

Two min heap to keep busy and free rooms:
busy room heap on (end time, room id)
    => make sure the earliest available room at heap top, if tie, smallest room id at top
free room heap on room id

When encounter a meeting that is delayed because no free room, it would definitely occupy the next available room
    => virtually assign the meeting to the busy heap's top room
To make sure this meeting is the earliest original start time among all would-be delayed meetings
    => sort meetings by start time

Time O(nlogn), Space O(n)

```python
from typing import List
import heapq

class Solution:
    def mostBooked(self, n: int, meetings: List[List[int]]) -> int:
        rooms = [0] * n
        meetings.sort()
        # heap to store & get min available room
        free = list(range(n))
        heapq.heapify(free)
        # heap to store ongoing meetings (end time, room id)
        busy = []
        for start, end in meetings:
            # vacate any meetings ending before current start
            while busy and busy[0][0] <= start:
                heapq.heappush(free, heapq.heappop(busy)[1])
            
            # assign current meeting to smallest empty room
            if free:
                rm = heapq.heappop(free)
                heapq.heappush(busy, (end, rm))
            else:
                # no available room, assign to next earliest room
                # this also guarantee 3, cus meetings are sorted
                next_end, rm = heapq.heappop(busy)
                heapq.heappush(busy, (next_end + end - start, rm))
            rooms[rm] += 1

        return rooms.index(max(rooms))
```
