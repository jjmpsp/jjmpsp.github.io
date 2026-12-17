---
title: How to pin programs to taskbar with powershell in Windows 10
date: 2019-05-05
tags: ["PowerShell", "Windows", "Automation", "SysAdmin"]
description: A PowerShell script to programmatically pin one or more applications to the Windows 10 and Server 2016 taskbar, and how it works.
updated: 2026-12-17
archived: true
---

Today I was looking for a solution to pin shortcuts to Windows .exe files / Windows binaries / Windows Applications (whatever you want to call them). For future reference, here is a solution which works perfectly with Windows Server 2016 and Windows 10. All credits go to the original author for the starting point. I just made some simple amends and modified the script to take a list of arguments so multiple applications can be added to the Windows Taskbar at the same time.

This solution can be used with configuration management and provisioning tools. All you have to do is supply a list of applications to be pinned and invoke a PowerShell script. Awesome!

<!--more-->

### Why is this so awkward?

You'd think pinning an app to the taskbar would be a one-liner. It used to be: older versions of Windows exposed a "Pin to taskbar" verb that scripts could call. Microsoft removed that from scripts in Windows 10, to stop installers from pinning themselves to everyone's taskbar without asking.

The function below gets around it with a bit of registry trickery. It temporarily registers the taskbar's own "pin" command as a custom right-click verb (called `{:}`), calls that verb on the file, and then cleans the registry key up again afterwards. It also checks the list of things that are already pinned first, so it won't pin the same app twice.

### The function

```powershell
# Function Credit: https://community.spiceworks.com/topic/2165665-pinning-taskbar-items-with-powershell-script
Function Set-PinTaskbar {
    Param (
        [parameter(Mandatory=$True, HelpMessage="Target item to pin")]
        [ValidateNotNullOrEmpty()]
        [string] $Target
        ,
        [Parameter(Mandatory=$False, HelpMessage="Target item to unpin")]
        [switch]$Unpin
    )
    If (!(Test-Path $Target)) {
        Write-Warning "$Target does not exist"
        Break
    }

    $KeyPath1  = "HKLM:\SOFTWARE\Classes"
    $KeyPath2  = "*"
    $KeyPath3  = "shell"
    $KeyPath4  = "{:}"
    $ValueName = "ExplorerCommandHandler"
    $ValueData =
        (Get-ItemProperty `
            ("HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Explorer\" + `
                "CommandStore\shell\Windows.taskbarpin")
        ).ExplorerCommandHandler

    $Key2 = (Get-Item $KeyPath1).OpenSubKey($KeyPath2, $true)
    $Key3 = $Key2.CreateSubKey($KeyPath3, $true)
    $Key4 = $Key3.CreateSubKey($KeyPath4, $true)
    $Key4.SetValue($ValueName, $ValueData)

    $Shell = New-Object -ComObject "Shell.Application"
    $Folder = $Shell.Namespace((Get-Item $Target).DirectoryName)
    $Item = $Folder.ParseName((Get-Item $Target).Name)

    # Registry key where the pinned items are located
    $RegistryKey = "HKCU:\Software\Microsoft\Windows\CurrentVersion\Explorer\Taskband"
    # Binary registry value where the pinned items are located
    $RegistryValue = "FavoritesResolve"
    # Gets the contents into an ASCII format
    $CurrentPinsProperty = ([system.text.encoding]::ASCII.GetString((Get-ItemProperty -Path $RegistryKey -Name $RegistryValue | Select-Object -ExpandProperty $RegistryValue)))
    # Specifies the wildcard of the current executable to be pinned, so that it won't attempt to unpin / repin
    $Executable = "*" + (Split-Path $Target -Leaf) + "*"
    # Filters the results for only the characters that we are looking for, so that the search will function
    [string]$CurrentPinsResults = $CurrentPinsProperty -Replace '[^\x20-\x2f^\x30-\x39\x41-\x5A\x61-\x7F]+', ''

    # Unpin if the application is pinned
    If ($Unpin.IsPresent) {
        If ($CurrentPinsResults -like $Executable) {
            $Item.InvokeVerb("{:}")
        }
    }
    Else {
        # Only pin the application if it hasn't been pinned
        If (!($CurrentPinsResults -like $Executable)) {
            $Item.InvokeVerb("{:}")
        }
    }
    
    $Key3.DeleteSubKey($KeyPath4)
    If ($Key3.SubKeyCount -eq 0 -and $Key3.ValueCount -eq 0) {
        $Key2.DeleteSubKey($KeyPath3)
    }
}

#Set-PinTaskbar("C:\windows\system32\notepad.exe");
#Set-PinTaskbar("C:\windows\system32\calc.exe");
```

### Pinning a list of apps

To pin several apps in one go, pass in a list and loop over it:

```powershell
$apps = @(
    "C:\Windows\System32\notepad.exe",
    "C:\Windows\System32\calc.exe",
    "C:\Program Files\Google\Chrome\Application\chrome.exe"
)

foreach ($app in $apps) {
    Set-PinTaskbar -Target $app
}
```

And to remove one again:

```powershell
Set-PinTaskbar -Target "C:\Windows\System32\calc.exe" -Unpin
```

### Things to watch out for

- **Run it as an administrator.** The function writes to `HKLM`, which needs admin rights.
- **It pins for the user running the script**, because the list of pinned items lives in that user's part of the registry (`HKCU`). If you're running it from a provisioning tool as SYSTEM, it won't end up on your users' taskbars.
- **Explorer might need a nudge.** If an icon doesn't show up straight away, sign out and back in.

---

**Update (2026):** tricks like this rely on undocumented Windows behaviour and can stop working after an update. For managing taskbars across lots of machines, Microsoft's supported route is a taskbar layout XML file deployed through Group Policy or Intune.
