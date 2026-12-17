---
title: Young Rewired State 2013 - Team Growify
date: 2013-11-12
tags: ["Young Rewired State", "Mentoring", "Hardware", "Arduino", "Raspberry Pi"]
description: Mentoring Team Growify at Young Rewired State 2013, building a plant management tool with a Raspberry Pi, an Arduino and open data.
archived: true
---

[![Young Rewired State 2013](/static/img/posts/yrs2013/YRS-2013.jpg)](/static/img/posts/yrs2013/YRS-2013.jpg)

During August 2013 I took part in an event called [Young Rewired State](https://youngrewiredstate.org/). This was my third year taking part in the event, but my first as a mentor.

<!--more-->

### What is Young Rewired State?

I have blogged about Young Rewired State before on my old blog, but just in case you are unaware of what the event is here's a brief description:

> Young Rewired State is a week long event for Young coders (18 or under) based in the United Kingdom. The aim of the event is to get more young people coding and interacting with open government datasets.

Previously, the Cardiff Young Rewired State event had been held at [Sequence](http://www.sequence.co.uk/), however this year it was held at [Box UK](http://www.boxuk.com/).

Going from taking part to mentoring was a really different experience. As a participant you're heads-down building your own thing all week. As a mentor, your job is to help the team make decisions, get unstuck, and keep things moving, without taking over the keyboard (which is harder than it sounds!).

### What we built: Growify

This year I helped create an app called [Growify (click for demo)](http://growify.herokuapp.com/users/sign_in). Growify is an online based plant management tool which makes use of a Raspberry Pi, an Arduino, and some special hardware that we hacked together with the help of an electronics hobbyist from BT.

The idea was that consumers could plant our hardware into their plants / shrubs / crops and track particular information about the life of their plant.

### How it worked

There were quite a few moving parts for a one-week project:

1. **Sensors in the soil.** Our custom hardware measured moisture, humidity and temperature levels around the plant.
2. **Arduino and Raspberry Pi.** The hardware was programmed using C and Python, and sent HTTP web requests at set intervals to our server.
3. **A Ruby REST API.** The backend web server received the readings and stored them against the right plant and user.
4. **Open data.** Weather and pollution zone data was pulled in to make the app more complete and relevant to the Young Rewired State brief.
5. **A live dashboard.** All of this information could be visualised within an online dashboard in live time, and a user could track further plants by adding them to their plants collection within their account.

Getting hardware, two programming languages, a web API and open data all talking to each other in a week is no small feat, especially for a team of under-18s. I was seriously impressed.

### Why I liked the idea

Being an ex-gardener I saw some potential in Growify for those who are looking to grow their own plants but absolutely suck at it. Growify would be an excellent all in one budget solution for those that simply don't have enough money for the specialist equipment which assists with growing plants.

Unfortunately though, none of the members within the Growify team continued working on the app beyond the week because of distance restrictions. This is a real shame but nonetheless Growify was still an excellent idea.

### The code is open source

Growify has since been made open source just in case you'd like to [take a look at the code](https://github.com/boxuk/growify).

If you'd like to know more about my time at Young Rewired State, I wrote an in depth guest post for [Box UK](http://www.boxuk.com/blog/young-rewired-state-2013-mentors-perspective/) explaining what I had gained out of the week from volunteering as a mentor.

### Roll on next year

All in all, this year was a great year for Young Rewired State in Cardiff and I can't wait to take part in the event again next year and see what other amazing ideas we can come up with.

If you're a developer and you've ever thought about mentoring, do it. You'll probably learn as much from the young people as they learn from you.
