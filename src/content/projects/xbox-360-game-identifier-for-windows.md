---
title: Xbox 360 Game Identifier (Windows GUI application)
description: A .NET Windows program for browsing an Xbox 360 hard drive, identifying games from their container files, and updating game files in minutes instead of hours.
tags: [".NET", "Windows", "Xbox 360"]
problem: "Xbox 360 games are stored under hexadecimal Title IDs, and updating game files on the console itself could take hours."
outcome: "A .NET program that identified each game from its container files and cut updates from hours to minutes, backed by a game database and a forum of user-submitted updates."
---

## Introduction

Xbox 360 Game Identifier was a Windows program written in .NET for accessing the file storage of your Xbox 360 hard drive. It helped identify which game was which by reading and parsing valid Xbox 360 game container files.

Once a hard drive had been loaded, you were given the option to update (or restore) game update files. This was a process that could take many hours to do on the Xbox 360 itself, so this program simplified that task and brought hours of time down to minutes.

The application itself was made up of a database of games, which tied in with a forum full of user submitted game updates.

## Screenshot(s)

<figure class="shot">
<a href="/static/img/projects/xbox-360-game-identifier/screenshot.jpg"><img src="/static/img/projects/xbox-360-game-identifier/screenshot.jpg" alt="Game Identifier by JJMPSP: a list of game IDs on the left, the selected game's icon, box art, release date, and description, and buttons to save box art, download game files, and change the save location" loading="lazy" /></a>
<figcaption>Game Identifier, showing the details for one game.</figcaption>
</figure>

## How it worked

On the Xbox 360, games and their files are stored in folders named after each game's **Title ID**, a hexadecimal code like `58410A06`. That's not much use to a human! The program read those IDs and the game container files, looked each one up, and showed you what it actually was:

- the game's name, icon, and box art,
- its release date and description, and
- options to save the artwork, download game files, and create a folder for every game ID in one go ("Mass Game ID Folder Maker").

It also had a built-in shoutbox, where users could chat and the admins posted updates (like warnings about slow download speeds).
