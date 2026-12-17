---
title: Downloading Google Chrome for a remote machine without internet access
date: 2019-07-07
tags: ["Google Chrome", "Windows", "Offline", "Tutorial"]
description: Where to get Google's official standalone (offline) installer for Chrome, and how to install it on a server with no internet access.
archived: true
---

You may have hit a situation where you need to install Google Chrome on a machine without internet access. This is particularly the case when I'm at work as I have to manage Windows servers that are behind a strict firewall without external internet access.

<img src="/static/img/posts/google-chrome/browser.jpg" class="img-fluid" alt="Google Chrome" />

<!--more-->

### Why the normal installer doesn't work

The installer you get from the Chrome homepage is tiny. That's because it isn't really Chrome at all: it's a little downloader that fetches the real browser from Google's servers when you run it. On a machine with no internet access, it just sits there and fails.

My usual approach for automating the installation of software on Windows Operating Systems is to install Chocolatey and run a remote script to execute a PowerShell shell to [install Google Chrome via Chocolatey](https://chocolatey.org/packages/GoogleChrome). But Chocolatey needs to reach the internet too, so that's no good here either.

### The answer: the standalone installer

What you need is the **standalone** (or "offline") installer, which contains the whole browser in one file. I was surprised that it took me around 10 minutes to find a trusted source using Google, so I have decided to write a blog post on this.

Here's the official link, straight from Google:

[https://www.google.com/chrome/b/?standalone=1](https://www.google.com/chrome/b/?standalone=1)

If you're installing on lots of machines in an organisation, Google also offers an MSI package as part of [Chrome Browser for Enterprise](https://chromeenterprise.google/browser/download/). MSIs are much easier to deploy silently with Group Policy or other deployment tools.

### Getting it onto the server

1. **Download the installer** on a machine that *does* have internet access.
2. **Check it's genuine.** Right-click the file, choose Properties, then the Digital Signatures tab. It should be signed by Google. Never install a browser from a random download site!
3. **Copy it across.** Use whatever your environment allows: a file share, a mapped drive through Remote Desktop, or (if all else fails) a USB stick.
4. **Install it.** Double-click it, or install it silently from an elevated PowerShell prompt:

```powershell
# Standalone .exe
.\ChromeStandaloneSetup64.exe /silent /install

# Enterprise .msi
msiexec /i GoogleChromeStandaloneEnterprise64.msi /qn
```

### Don't forget about updates

Here's the catch: Chrome normally keeps itself up to date over the internet. On an offline server it can't, so it will slowly fall behind on security fixes. Make a note to repeat the process every so often, or use your organisation's patching tools to push new versions out.

Hopefully this saves you the 10 minutes it cost me!
