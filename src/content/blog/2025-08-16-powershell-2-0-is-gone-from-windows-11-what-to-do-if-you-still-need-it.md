---
title: "PowerShell 2.0 Is Gone from Windows 11: What Now?"
date: 2025-08-16
tags: ["PowerShell", "Windows", "Security", "SysAdmin", "Legacy"]
description: Microsoft has removed Windows PowerShell 2.0 from Windows 11 24H2 and Windows Server 2025. Why it went, Microsoft's last-resort way to put it back, and what to do if an old script or product still depends on it.
ogDescription: PowerShell 2.0 has been removed from Windows 11 24H2 and Windows Server 2025. Here's why, and your options if something still needs it.
---

Microsoft has finally pulled the plug on Windows PowerShell 2.0. It's removed from Windows 11 version 24H2 starting with the August 2025 non-security update, and from Windows Server 2025 starting with the September 2025 security update. Microsoft's announcement is [KB5065506](https://support.microsoft.com/help/5065506).

For most people this changes nothing. Windows PowerShell 5.1 is still there, and PowerShell 7 is a quick install away. But if you look after an old script, installer, or product that was written for 2.0, it's worth knowing what's happened and what your options are.

<!--more-->

## Why PowerShell 2.0 Had to Go

PowerShell 2.0 shipped with Windows 7 and Windows Server 2008 R2 back in 2009, and Microsoft deprecated it in 2017. It hung around for eight more years as an optional Windows feature, mostly for compatibility.

The problem is what 2.0 *doesn't* have. The security features added in PowerShell 5 don't exist in the 2.0 engine:

- **No AMSI**, so antivirus and EDR tools can't inspect script content as it runs.
- **No script block logging**, so there's no record of the code that was actually executed.
- **No Constrained Language Mode**, so lockdown policies don't apply.

That made `powershell.exe -Version 2` a well-known downgrade trick. An attacker who could run commands on a machine with the 2.0 engine installed simply asked for the old version, and most of the monitoring disappeared. The engine didn't need to be in use for this to work. It just needed to be present.

Removing it closes that gap for good, and lets Microsoft delete a pile of legacy code.

## Can You Add It Back?

Not through Windows Features. Once the update is installed, the "Windows PowerShell 2.0" entry is gone, and asking for `-Version 2` just starts the default engine (5.1) instead.

Microsoft does document one escape hatch, which it calls "a last resort temporary mitigation". The KB article links to a download, `ps2DLC.zip`. You extract it, open PowerShell as an administrator in that folder, and run `.\loadGAC.ps1` to put the 2.0 engine back. Get the download from the link in [the KB article](https://support.microsoft.com/help/5065506) itself, not from a copy elsewhere.

Before you do that, remember that reinstalling it brings the downgrade attack back on that machine. If something genuinely can't run without 2.0, your options from best to worst are:

1. **Fix the script.** This is nearly always the real answer (see below).
2. **Upgrade the product.** The usual culprits are old versions of Exchange, SharePoint, and SQL Server, plus some installers that check for 2.0 explicitly. Newer versions of those products use modern PowerShell. For third-party tools, check whether the vendor has a newer release.
3. **Isolate it.** Run the legacy workload in a VM on an older Windows release that still has the 2.0 feature, with as little network access as you can get away with.
4. **Use Microsoft's reinstall package**, on as few machines as possible, as a stopgap while you do one of the above.

## Migrating a 2.0 Script

The good news is that 5.1 is almost entirely backwards compatible with 2.0, so most scripts run unchanged. The ones that break usually do so because something in them asks for 2.0 explicitly. Things to look for:

- `#Requires -Version 2` at the top of a script. This means "2.0 or later", so it's usually harmless, but check it anyway.
- Scheduled tasks, shortcuts, or batch files that call `powershell.exe -Version 2`. Remove the flag and test.
- Modules or snap-ins written for the .NET 2.0/3.5 runtime. These are the hardest cases and may need replacing.

Once a script runs on 5.1, consider whether it should move to PowerShell 7. That's the version still getting new features, and it runs on Linux and macOS as well.

## Before You Update Everything

If you manage a fleet of machines:

- **Search first.** Look through scheduled tasks, Group Policy scripts, deployment tooling, and installers for `-Version 2` before the update lands, rather than finding out from a failed overnight job.
- **Test on a 24H2 machine.** Run the important scripts there before rolling the update out widely.
- **Remove it from older machines too.** Windows 11 23H2 and older still have the optional 2.0 feature. If nothing there needs it, turn it off now (`Disable-WindowsOptionalFeature -Online -FeatureName MicrosoftWindowsPowerShellV2Root`) and get the security benefit early.

PowerShell 2.0 had a good run. Sixteen years is a long time for any piece of software, and an eternity for one that attackers liked this much. Time to let it go.
