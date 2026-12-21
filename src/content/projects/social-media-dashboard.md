---
title: Social Media Dashboard (Featured on KickStarter)
description: A web app for managing Facebook, Twitter, Instagram, Google+, and Foursquare from one place, built as a university project and taken to Kickstarter.
tags: ["PHP", "Laravel", "APIs", "Social Media", "Kickstarter"]
problem: "Managing several social media accounts means jumping between apps all day."
outcome: "One app for Facebook, Twitter, Instagram, Google+, and Foursquare. It started as a university project, became stable enough after three more months to take to Kickstarter, and I was still using it a year later."
---

## Introduction to Social Media Dashboard

Social Media Dashboard does exactly what it says on the tin. It is a Social Media Dashboard for managing all of your social media accounts.

This project was originally a University project, but me and my good friend Jack Rimell decided to carry on working on the app in our spare time outside of University. After 3 months of development, we had quite a stable project so we decided to Kickstart this project to see if anybody else was interested in it. We wanted to turn our prototyped web application into a real mobile app, but unfortunately our KickStarter campaign failed so we didn't have the funding to continue developing the app.

The app is currently still used by me just over a year after developing it, so there definitely is a possibility that I may continue working on it in the future. If you'd like to read more about the project, the campaign page for SocialMediaDashboard is still archived on Kickstarter.

<figure class="shot">
<img src="/static/img/projects/social-media-dashboard.gif" alt="Screen recording of Social Media Dashboard switching between social networks" loading="lazy" />
<figcaption>Screen recording of Social Media Dashboard.</figcaption>
</figure>

## Features of Social Media Dashboard

Quickly manage multiple Social Media accounts all from one app, including:

- Facebook
- Twitter
- Instagram
- Google Plus
- Foursquare

## How it worked

Each social network has its own API, its own way of logging in (OAuth), its own rate limits and its own idea of what a "post" is. The dashboard connected to each one on the user's behalf, pulled everything into one common format, and showed it in a single feed. Posting worked the same way in reverse: write once, and send it to whichever networks you picked.

I wrote up the biggest things I learned along the way (API rate limits, caching, and handling APIs that fail) in [lessons from building a social media dashboard](/blog/2014-08-20-lessons-from-building-a-social-media-dashboard.html).
