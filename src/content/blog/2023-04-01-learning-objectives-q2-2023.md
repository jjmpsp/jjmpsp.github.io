---
title: "Learning Objectives for Quarter 2 of 2023"
description: "My learning goals for Q2 2023 - using Python to automate everyday tasks, and plugging the OpenAI API into those scripts."
date: "2023-04-01"
tags: ["Learning", "Goals", "OpenAI", "Python"]
---

Another quarter, another set of technologies to master. The tech world moves fast, and sticking to a learning plan is the only way to keep up.

<!--more-->

### Retrospective on Last Quarter

Last quarter's plan was all about understanding how the **OpenAI** models work and how to prompt them. This quarter, I'm moving on to the second item on my list.

### Focus for Q2 2023

For this quarter, my primary focus is shifting towards **AI & Automation**.

1. **Mastering OpenAI:** I want to go beyond the basics and understand the internals.
2. **Exploring Python:** I've heard great things about this tool and want to build a small side project with it.
3. **Reading:** I'm planning to finish "Designing Data-Intensive Applications" (again).

### This quarter: Python for automation

I've used Python on and off for years (including the [data science courses back in 2019](/blog/2019-09-16-learning-objectives-for-q4.html)), but I want to get much better at using it for the boring, repetitive tasks that eat up a working week:

- **Files and folders:** renaming, sorting and archiving (I did a similar thing [with PowerShell](/blog/2019-03-03-powershell-monthly-backup-archive.html) a while back).
- **Spreadsheets and CSVs:** reading, cleaning and combining them with `csv` and pandas.
- **APIs:** pulling data from web services with `requests`.
- **Scheduling:** running scripts automatically with cron or Windows Task Scheduler.

And the bit that ties it to last quarter: using the OpenAI API *inside* these scripts. Summarising a pile of text, categorising support tickets, or turning messy notes into a tidy format are all things a script couldn't easily do before.

```python
import csv
from pathlib import Path

# Combine every CSV in a folder into one file
rows = []
for path in Path("reports").glob("*.csv"):
    with path.open(newline="") as f:
        rows.extend(csv.DictReader(f))

if rows:
    with open("combined.csv", "w", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=rows[0].keys())
        writer.writeheader()
        writer.writerows(rows)
```

### How I'm going to do it

- *Automate the Boring Stuff with Python* by Al Sweigart, which is [free to read online](https://automatetheboringstuff.com/).
- Keeping a list of every repetitive task I do at work, then picking one a week to automate.
- Using virtual environments (`python -m venv`) for every project, so dependencies don't clash.

### Practical Projects

I plan to build a small demo application using **GitHub Copilot** to cement this knowledge. Theory is good, but code is better.

What are you learning this quarter?
