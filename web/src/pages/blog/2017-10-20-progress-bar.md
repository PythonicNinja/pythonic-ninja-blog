---
layout: ../../layouts/PostLayout.astro
title: Add a progress meter to your loops in a second
date: 2017-10-20
category: python
tags: ['python', 'utils', 'shell']
---

## Problem

Your script is processing 100 files. After a minute of silence, how do you tell whether it’s stuck or almost done?

## Solution

Wrap the iterable in `tqdm()` to show a progress bar with the number of items processed and an estimate of the time remaining.

![Terminal showing a progress bar for 100 files](/art/tqdm.svg)

```bash
pip install tqdm
```

## Example

Save this as `process.py` and run `python process.py`. The short pause simulates processing each file.

```python
from time import sleep

from tqdm import tqdm

for file_number in tqdm(range(100), desc="Files"):
    sleep(0.04)
```

## Take it further

If your loop reads from a generator and you know how many items to expect, pass `total` so the bar can show a percentage. For example, use `tqdm(files, total=100, desc="Files")`.
