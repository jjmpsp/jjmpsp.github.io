---
title: Loner.me (Social networking website)
description: A social network I built from scratch in PHP, Node.js, and JavaScript to win a bet, with live chatrooms, feeds, notifications, search, and a music jukebox.
tags: ["PHP", "Node.js", "JavaScript", "WebSockets", "Social Network"]
problem: "A friend bet me I couldn't build a social network from scratch."
outcome: "Three months later the site was live, with chatrooms, feeds, and posting. Around 100 active users took to the chatrooms before I let the domain expire."
---

## Introduction to Loner.me Social Network

loner.me was a social network written from scratch in PHP, Node, JavaScript, HTML, and CSS. I once told a friend that it would be interesting to see if I could create a social networking website from scratch with my current web development knowledge. He had a bet that I couldn't so I spent 3 months creating one and this is the result.

Looking back at the website now, it's pretty damn ugly because it lacks quite a bit of styling, but I still like it. I am quite glad that I managed to create this website because it helped me learn so much more about website development and server management. The website was live for some time and I managed to get around 100 active users using the chatroom feature because they thought it was pretty cool. When the domain expired I decided that I didn't want to continue working on this website, so I closed it down.

<figure class="shot">
<a href="/static/img/projects/loner/screenshot14.jpg"><img src="/static/img/projects/loner/screenshot14.jpg" alt="The Loner.me chatrooms page, listing rooms such as Couch Potato, Gaming, Holiday, Lego, and Linux" loading="lazy" /></a>
<figcaption>The chatrooms page, the most popular part of the site.</figcaption>
</figure>

## Features of Loner.me Social Network

- **Chatrooms** with full socket support for live updates.
- **Posting** of text statuses, images, videos, and links.
- **User feeds.**
- **Live search**, with suggestions as you type.
- **Live post updating**, so new posts appear without refreshing the page.
- **Full profile editing.**
- **'Liking' and sharing** of posts.
- **A live notification system.**
- **A 'Jukebox'** for listening to music from various music providers whilst you used the social networking website.
- **Very minimal responsive design.**

## How it worked

The main website was written in PHP, with the pages served in the usual way. The "live" parts (chat messages, new posts, and notifications appearing without a refresh) were handled by a separate Node.js server using WebSockets. A WebSocket keeps a connection open between the browser and the server, so the server can push new messages to everyone in a chatroom the moment they're sent, instead of each browser having to keep asking "anything new?".

## Screenshots

<div class="gallery">
<figure><a href="/static/img/projects/loner/screenshot8.jpg"><img src="/static/img/projects/loner/screenshot8.jpg" alt="The Loner.me sign-up page with trending tags and a registration form" loading="lazy" /></a><figcaption>The sign-up page, with the tags being talked about right now.</figcaption></figure>
<figure><a href="/static/img/projects/loner/screenshot4.jpg"><img src="/static/img/projects/loner/screenshot4.jpg" alt="The Loner.me stream showing status updates from several users" loading="lazy" /></a><figcaption>The stream of posts from people you follow.</figcaption></figure>
<figure><a href="/static/img/projects/loner/screenshot1.jpg"><img src="/static/img/projects/loner/screenshot1.jpg" alt="A Loner.me profile page with an image post" loading="lazy" /></a><figcaption>A profile page with an image post.</figcaption></figure>
<figure><a href="/static/img/projects/loner/screenshot9.jpg"><img src="/static/img/projects/loner/screenshot9.jpg" alt="A shared link shown as a preview card in a Loner.me post" loading="lazy" /></a><figcaption>Shared links were turned into preview cards.</figcaption></figure>
<figure><a href="/static/img/projects/loner/screenshot7.jpg"><img src="/static/img/projects/loner/screenshot7.jpg" alt="A single Loner.me post with a comment and the notifications panel" loading="lazy" /></a><figcaption>A single post with comments, and live notifications in the corner.</figcaption></figure>
<figure><a href="/static/img/projects/loner/screenshot10.jpg"><img src="/static/img/projects/loner/screenshot10.jpg" alt="The Loner.me search box showing live suggestions" loading="lazy" /></a><figcaption>Live search suggestions.</figcaption></figure>
<figure><a href="/static/img/projects/loner/screenshot6.jpg"><img src="/static/img/projects/loner/screenshot6.jpg" alt="The Loner.me Jukebox music search window showing album covers" loading="lazy" /></a><figcaption>The Jukebox music search.</figcaption></figure>
<figure><a href="/static/img/projects/loner/screenshot13.jpg"><img src="/static/img/projects/loner/screenshot13.jpg" alt="A conversation inside a Loner.me chatroom" loading="lazy" /></a><figcaption>Inside a chatroom.</figcaption></figure>
</div>
