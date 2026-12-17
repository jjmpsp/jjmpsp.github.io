---
title: Using git as a backup solution is a really bad idea.
date: 2018-10-10
tags: ["Git", "Version Control", "Best Practices", "Backup"]
description: Why you should never rely solely on a version control system for project backups, and what a proper backup looks like instead.
archived: true
---

Way too often I hear of newbie developers losing their work because they use git as their primary backup solution. While git is incredibly powerful, it is not a replacement for a proper backup strategy.

<!--more-->

### So what exactly is git then?

Git is a version control system and that should be its main purpose. You should use Git to keep track of changes to your files and collaborate with others, not as the final safety net for your data.

### A typical scenario

Allow me to explain a typical scenario where this becomes an issue:

Imagine you are working on a critical feature late at night. You have been committing locally but haven't pushed to a remote server like GitHub or GitLab. Suddenly, your hard drive fails or your laptop is stolen. Because you treated git as your "backup," you might think you are safe. But if the local `.git` directory is gone, everything is gone.

### "But I push to GitHub!"

Even if you push to a remote, git only tracks what you tell it to. It doesn't back up:

- **your database** (the actual data, not just the schema),
- **your environment variables and secrets** (which really shouldn't be in git anyway!),
- **anything in `.gitignore`**: uploads, logs, local config, build output,
- **those untracked assets** that "don't belong in the repo",
- **stashes and unpushed branches**, which only ever live on your machine.

And a remote isn't immune to mistakes either. A `git push --force` from the wrong branch, a deleted repository, or a locked account can take your "backup" away just as easily as a dead hard drive.

### What a real backup looks like

A true backup should be automated, off-site, and inclusive of the entire project state - not just the source code.

A good rule of thumb is the **3-2-1 rule**:

- **3** copies of your data,
- on **2** different types of storage,
- with **1** copy off-site.

For a typical web project, that might mean:

1. **Automate it.** A backup you have to remember to run is a backup that won't happen. Use a scheduled task or cron job, or your operating system's built-in tool (Time Machine on a Mac, File History on Windows).
2. **Back up the database separately**, with something like `mysqldump` on a schedule, and keep a few days' worth rather than overwriting the same file each night.
3. **Send a copy off-site.** A cloud storage provider or backup service is fine. Just not the same disk as the original!
4. **Test your restores.** Every now and then, actually try restoring something. A backup you've never restored from is just a hope.

### Use both

None of this means git is bad. Git is fantastic at what it's for: history, branches, collaboration, and being able to see exactly what changed and when. Keep using it, keep pushing often, and keep committing little and often.

Don't let git give you a false sense of security. Use it for versioning, but use a dedicated backup tool for your peace of mind.
