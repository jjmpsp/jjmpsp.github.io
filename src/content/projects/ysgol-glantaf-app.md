---
title: Ysgol Glantaf App
description: A Welsh-language HTML5 web app I built for my school, with announcements, timetables, and lesson information pulled from the school's online system.
tags: ["HTML5", "JavaScript", "PHP", "Mobile", "Welsh"]
problem: "Getting announcements and timetables out of my school's online system and onto pupils' phones, in Welsh."
outcome: "A Welsh-language web app with announcements, timetables, the current lesson, and experimental GPS registration. Chatting with Moodle friends was never finished because of scraping limits."
---

## Introduction to Ysgol Glantaf App

This is a web app which I built for my school. The app tied in with the school’s online system by authenticating and scraping information from the user’s account. The app also had support for chatting to Moodle friends, but this feature was never complete due to limitations with scraping data. The app was built in the very early days of when HTML5 was introduced.

As Ysgol Glantaf is a Welsh-medium school, the app was in Welsh.

## Features of Ysgol Glantaf App

- **Announcements** (Cyhoeddiadau).
- **Timetable** (Amserlen) and current lesson information ("Pa wers?", or "Which lesson?").
- **Registration** from within the app by using a phone’s GPS (experimental).
- **The school's Twitter feed.**
- **Contacts** (Cysylltiadau).

## Screenshot of Ysgol Glantaf App

<figure class="shot" style="max-width: 18rem;">
<img src="/static/img/projects/glantaf/app.jpg" alt="The Ysgol Glantaf app on an Android phone, showing a grid of Welsh-language buttons for announcements, current lesson, Twitter, contacts, timetable, tasks, device, about, and log out" loading="lazy" />
<figcaption>The app's home screen, 2012.</figcaption>
</figure>

## How it worked

The school's system didn't have an API, so the app logged in to it as the student and read the information it needed from the pages, a technique called **scraping**. It worked, but it was fragile: if the school's pages changed, the app broke. That's also why chatting with Moodle friends was never finished, as the data just wasn't reliable enough to scrape.

Building it as a web app, rather than a native app, meant it worked on any smartphone with a modern browser, without going through an app store.
