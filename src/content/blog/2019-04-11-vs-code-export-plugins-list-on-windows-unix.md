---
title: How to export Visual Studio Code Plugins list
date: 2019-04-11
tags: ["VS Code", "Tooling", "Productivity", "Plugins"]
description: A quick tip for exporting your VS Code extensions list and installing them on another machine via the command line, on Windows, macOS and Linux.
archived: true
---

You may have a situation where you need to export your config to another machine, or you may want to share your Visual Studio Code plugins list with another developer.
Luckily, there is a nice way of doing this through the command line.

<!--more-->

### Export the list (Machine A)

In the VS Code PowerShell terminal:

```powershell
code --list-extensions > extensions.list
```

That creates a text file with one extension ID per line, something like:

```text
dbaeumer.vscode-eslint
eamodio.gitlens
esbenp.prettier-vscode
ms-vscode.powershell
```

### Install them all (Machine B)

Copy `extensions.list` to machine B.

In the VS Code PowerShell terminal:

```powershell
cat extensions.list |% { code --install-extension $_}
```

On macOS or Linux, the same thing in Bash looks like this:

```bash
cat extensions.list | xargs -L 1 code --install-extension
```

### Tips

- **`code` not found?** On a Mac, open the Command Palette in VS Code (`Cmd+Shift+P`) and run "Shell Command: Install 'code' command in PATH". On Windows it's added for you by the installer.
- **Want the exact versions?** Use `code --list-extensions --show-versions`.
- **Keep it in your dotfiles.** If you keep your config in a git repo, commit `extensions.list` too, and a new machine is one command away from being set up.
- **This only covers extensions.** Your `settings.json` and keybindings live in your VS Code user folder, so copy those over as well. If you'd rather not do it by hand, the [Settings Sync](https://marketplace.visualstudio.com/items?itemName=Shan.code-settings-sync) extension can sync settings, keybindings and extensions through a GitHub Gist.

Many thanks to @milanio on Stack Overflow for this great solution: [stackoverflow.com/a/49936683](https://stackoverflow.com/a/49936683/1007680).
