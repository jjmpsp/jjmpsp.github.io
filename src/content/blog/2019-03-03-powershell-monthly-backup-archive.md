---
title: Organising backups in a monthly folder structure with Powershell
date: 2019-03-03
tags: ["PowerShell", "Automation", "Backups", "Windows"]
description: A handy PowerShell script that automatically sorts files into year/month folders, how it works, and how to schedule it.
archived: true
---

Today I want to share a super handy PowerShell snippet for creating monthly archives.

If you've got a folder full of log files, database dumps or backups that just keeps growing, it doesn't take long before it's impossible to find anything. This script sorts every file into a `year\month` folder based on when it was last modified, so you end up with something like this:

```text
C:\logs\unorganised\
├── 2018\
│   ├── 11\
│   └── 12\
└── 2019\
    ├── 1\
    ├── 2\
    └── 3\
```

<!--more-->

### The script

```powershell
$LogArchiveDirectory = "C:\logs\unorganised"

get-childitem | % {

    $file = $_.FullName
    $date = Get-Date ($_.LastWriteTime)
    $month = $date.month
    $year = $date.year

    new-item -type Directory -path "$LogArchiveDirectory\$year\$month" -Force
    move-item $file "$LogArchiveDirectory\$year\$month"
}
```

### How it works

- `Get-ChildItem` lists the files in the current folder, and `%` (short for `ForEach-Object`) runs the block once for each one.
- `LastWriteTime` is the date the file was last modified. We pull the month and year out of it.
- `New-Item -Force` creates the `year\month` folder. The `-Force` means it won't complain if the folder already exists.
- `Move-Item` moves the file into it.

### A slightly more robust version

The snippet above works on whatever folder you run it *from*, which is easy to get wrong. Here's a version that points straight at the folder, only touches files (not the year folders it has already made), and pads the month so the folders sort properly (`01`, `02`... `12` rather than `1`, `10`, `11`, `12`, `2`):

```powershell
$LogArchiveDirectory = "C:\logs\unorganised"

Get-ChildItem -Path $LogArchiveDirectory -File | ForEach-Object {
    $year   = $_.LastWriteTime.ToString("yyyy")
    $month  = $_.LastWriteTime.ToString("MM")
    $target = Join-Path $LogArchiveDirectory "$year\$month"

    New-Item -ItemType Directory -Path $target -Force | Out-Null
    Move-Item -Path $_.FullName -Destination $target
}
```

Want to check what it's going to do before it moves anything? Add `-WhatIf` to the `Move-Item` line and run it. PowerShell will list every move without actually doing it.

### Running it automatically

Save the script as something like `C:\scripts\archive-logs.ps1`, then create a scheduled task to run it every night:

```powershell
$action  = New-ScheduledTaskAction -Execute "powershell.exe" -Argument "-NoProfile -File C:\scripts\archive-logs.ps1"
$trigger = New-ScheduledTaskTrigger -Daily -At 2am
Register-ScheduledTask -TaskName "Archive logs" -Action $action -Trigger $trigger
```

And that's it. Set it and forget it!
