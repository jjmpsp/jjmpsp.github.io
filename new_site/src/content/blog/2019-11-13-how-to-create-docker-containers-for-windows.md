---
title: "How to Create Docker Containers for Windows"
date: 2019-11-13
tags: ["Docker", "Windows", "DevOps", "Containers", "Tutorial"]
description: A guide to developing Windows Docker containers using the windowsservercore image.
archived: true
---

Part of my work at my current workplace (NHS Wales) involves developing Windows Docker Containers to recreate some of our infrastructure locally. Yes, that’s right, Windows Containers.

The problem with Windows containers right now is that they aren't quite as mature as their Linux counterparts, especially in terms of community support and documentation. Microsoft is doing a lot of work to improve this, but it still requires some specific knowledge to get right.

<!--more-->

### The Base Image

When developing for Windows, you'll likely use Microsoft’s `windowsservercore` image. At the moment, the main benefit of these containers is process isolation and recreating legacy environments.

### Extending the Base Image

When creating your Dockerfile, you should inherit from a specific tag. As there is often no ‘latest’ tag for these images, you must determine the most stable version for your needs.

```dockerfile
FROM mcr.microsoft.com/windows/servercore:ltsc2019
LABEL maintainer="Joel Murphy"
```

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

This will fire up a PowerShell terminal inside the container, allowing you to inspect the system for underlying issues or configure services directly.

### Conclusion

You can exit out of the container by simply typing `exit`. I hope this tutorial has given you some guidance on how to start developing Docker Containers for Windows.
