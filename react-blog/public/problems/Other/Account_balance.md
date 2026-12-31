---
topic: Codility - Account Balance of a Year
created: 2026-10-30
updated: 2026-10-30
title: Account Balance of a Year
title_slug: account-balance-of-a-year
---
Codility

Given transaction list A with positive int as income, negative int as payment
And list B with same length of A, of transaction date in "yyyy-mm-dd" format
For each month, there would be $5 account fee unless:
    payment count >= 3 AND payment total >= $100
Listed year will be 2020. Find final balance of year 2020.

Find transaction total, and filter out months require paying fee.

```python
from typing import List

def year_balance(A: List[int], B: List[str]) -> int:
    transaction_balance = sum(A)

    months = 12
    # filter and record payment record
    record = {m: [] for m in range(1, months+1)}
    for i in range(len(A)):
        amount = A[i]
        month = int(B[i].split('-')[1])
        if amount < 0:
            record[month].append(amount)

    # calculate yearly fee by months
    fee = 0
    for month in range(1, months+1):
        payments = record[month]
        if len(payments) >= 3 and sum(payments) <= -100:
            continue
        fee += 5

    return transaction_balance - fee
```
