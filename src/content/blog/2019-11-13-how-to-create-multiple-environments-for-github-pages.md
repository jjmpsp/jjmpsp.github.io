---
title: "How to Create Multiple Environments for GitHub Pages"
date: 2019-11-13
tags: ["GitHub Pages", "CI/CD", "DevOps", "Tutorial", "Web Development"]
description: How to set up separate staging and production environments for a GitHub Pages site, with per-environment config and an automated deployment pipeline.
archived: true
---

Having a strong CI/CD pipeline is critical to a good software development lifecycle, and your static sites on GitHub Pages are no exception.

As I discussed in my previous posts about rebuilding this site, automation is key to maintaining quality and speed.

<!--more-->

## Why bother with a staging environment?

GitHub Pages publishes whatever you push, straight away. That's great until you push a broken layout, a typo in your homepage, or a half-finished post. A staging environment gives you somewhere to check changes in a real, hosted copy of the site before they go live to the world.

## The basic idea

When you're managing multiple environments (e.g. staging vs. production) for a GitHub Pages site, you need to think about how your build process handles different configurations.

The simplest setup uses **two repositories**:

| Environment | Repository | URL |
|---|---|---|
| Staging | `username/my-site-staging` | `username.github.io/my-site-staging` |
| Production | `username/username.github.io` | your custom domain |

You work on a `develop` branch, which deploys to the staging repository. When you're happy, you merge into `master`, which deploys to production.

## Per-environment config

With Jekyll, you can keep the shared settings in `_config.yml` and put anything that differs into a small extra file:

```yaml
# _config.staging.yml
url: "https://username.github.io"
baseurl: "/my-site-staging"
google_analytics: ""   # don't pollute live analytics
```

Then build with both files. Later files override earlier ones:

```bash
bundle exec jekyll build --config _config.yml,_config.staging.yml
```

It's also a good idea to stop search engines indexing your staging site, with a `robots.txt` that disallows everything, or a `noindex` meta tag that only appears on staging.

## Automating the deployment

By using GitHub Actions (or a similar CI tool like Travis CI), you can automate the deployment of your code to different branches or even different repositories. Here's a sketch of a workflow that builds and deploys on every push to `develop`:

```yaml
# .github/workflows/staging.yml
name: Deploy to staging
on:
  push:
    branches: [develop]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v1
      - uses: actions/setup-ruby@v1
        with:
          ruby-version: 2.6
      - run: |
          gem install bundler
          bundle install
          bundle exec jekyll build --config _config.yml,_config.staging.yml
      # Then push the contents of _site to the staging repository's
      # gh-pages branch, using a deploy key or token stored as a secret.
```

A second workflow, triggered by pushes to `master`, does the same with the production config.

## Keep it consistent

Documentation and consistency are your best friends here. Ensure that your environment variables and build scripts are well-organised so that moving from staging to production is a non-event:

- Keep secrets (tokens, API keys) in your CI tool's secret store, never in the repository.
- Use the same build command in both environments, with only the config file changing.
- Write down how a change gets from your laptop to production, so anyone else on the project can follow it.

How do you test your static sites before they go live?
