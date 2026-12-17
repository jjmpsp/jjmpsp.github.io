---
title: "How to Create Docker Containers for Windows"
date: 2019-11-13
tags: ["Docker", "Windows", "DevOps", "Containers", "Tutorial"]
description: A beginner's guide to Windows Docker containers - picking a windowsservercore base image, writing a Dockerfile, building and running it, and getting a PowerShell prompt inside.
archived: true
---

Part of my work at my current workplace (NHS Wales) involves developing Windows Docker Containers to recreate some of our infrastructure locally. Yes, that's right, Windows Containers.

The problem with Windows containers right now is that they aren't quite as mature as their Linux counterparts, especially in terms of community support and documentation. Microsoft is doing a lot of work to improve this, but it still requires some specific knowledge to get right.

<!--more-->

### What you need

- **Windows 10 Pro/Enterprise or Windows Server 2016/2019.** Windows containers share the host's Windows kernel, so you need a Windows machine to run them.
- **Docker Desktop** (Windows 10) or **Docker Engine** (Windows Server).
- On Docker Desktop, switch to Windows containers: right-click the Docker icon in the system tray and choose **"Switch to Windows containers..."**.

### The Base Image

When developing for Windows, you'll likely use Microsoft's `windowsservercore` image. At the moment, the main benefit of these containers is process isolation and recreating legacy environments.

Microsoft publishes a few base images, from smallest to largest:

| Image | Good for |
|---|---|
| `nanoserver` | Tiny, but very limited. Mainly for .NET Core apps. |
| `servercore` | Full Windows Server without the desktop. Runs most traditional Windows apps, IIS and .NET Framework. |
| `windows` | The full Windows API, for apps that need things Server Core doesn't have. |

Be aware that they're big. Even Server Core is several gigabytes, so the first pull takes a while.

### Extending the Base Image

When creating your Dockerfile, you should inherit from a specific tag. As there is often no 'latest' tag for these images, you must determine the most stable version for your needs. The version also matters more than on Linux: the container's Windows version needs to be compatible with the host's version (unless you use Hyper-V isolation).

```dockerfile
FROM mcr.microsoft.com/windows/servercore:ltsc2019
LABEL maintainer="Joel Murphy"

# Use PowerShell for the RUN commands below
SHELL ["powershell", "-Command"]

# Example: install IIS
RUN Install-WindowsFeature Web-Server

# Copy your site into the default IIS folder
COPY ./site/ C:/inetpub/wwwroot/
```

### Building and running it

```bash
docker build -t my-windows-app .
docker run -d -p 8080:80 --name my-windows-app my-windows-app
```

(For a long-running service like IIS, Microsoft's `mcr.microsoft.com/windows/servercore/iis` image adds a `ServiceMonitor.exe` entry point that keeps the container running. If your container stops immediately, a missing long-running process is usually why.)

### Getting into the Container

One of the most useful things during development is being able to 'hop onto' the system and do some sysadmin work. You can do this by executing PowerShell within the running container.

From your Host Operating System, issue the following command:

```bash
docker exec -it <name_of_container> powershell
```

For example:

```bash
docker exec -it suspicious_galois powershell
```

(`suspicious_galois` is one of the random names Docker gives a container when you don't use `--name`. Run `docker ps` to see yours.)

This will fire up a PowerShell terminal inside the container, allowing you to inspect the system for underlying issues or configure services directly.

### Conclusion

You can exit out of the container by simply typing `exit`. I hope this tutorial has given you some guidance on how to start developing Docker Containers for Windows.
