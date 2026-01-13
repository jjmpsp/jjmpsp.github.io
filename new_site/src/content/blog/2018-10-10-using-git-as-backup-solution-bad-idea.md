title: Using git as a backup solution is a really bad idea.
date: 2018-10-10
tags: ["Git", "Version Control", "Best Practices", "Backup"]
description: Why you should never rely solely on a version control system for project backups.
archived: true
---

Way too often I hear of newbie developers losing their work because they use git as their primary backup solution. While git is incredibly powerful, it is not a replacement for a proper backup strategy.

So what exactly is git then?
Git is a version control system and that should be its main purpose. You should use Git to keep track of changes to your files and collaborate with others, not as the final safety net for your data.

Allow me to explain a typical scenario where this becomes an issue:

Imagine you are working on a critical feature late at night. You have been committing locally but haven't pushed to a remote server like GitHub or GitLab. Suddenly, your hard drive fails or your laptop is stolen. Because you treated git as your "backup," you might think you are safe. But if the local `.git` directory is gone, everything is gone.

Even if you push to a remote, git only tracks what you tell it to. It doesn't back up your database, your environment variables, or those untracked assets that "don't belong in the repo." A true backup should be automated, off-site, and inclusive of the entire project state - not just the source code.

Don't let git give you a false sense of security. Use it for versioning, but use a dedicated backup tool for your peace of mind.
