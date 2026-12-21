---
title: "Lessons from Building a Social Media Dashboard in My Spare Time"
description: "What I learned from my first real side project - aggregating Twitter, Facebook, and Instagram feeds."
date: "2014-08-20"
tags: ["Side Projects", "API", "JavaScript", "PHP", "Learning", "Web Development"]
archived: true
---

Over the past few months, I've been working on a side project in my spare time: a **social media dashboard** that aggregates feeds from Twitter, Facebook, and Instagram into one unified view. It started as a simple idea—"wouldn't it be nice to see everything in one place?"—and turned into a crash course in API integration, rate limiting, and the realities of building something real outside of work.

Here's what I learned.

<!--more-->

## 1. APIs Are Not Created Equal

I naively thought all social media APIs would work similarly. They don't.

- **Twitter's API** was the easiest to work with. Good documentation, predictable JSON responses, and OAuth 1.0a was straightforward once I got past the initial learning curve.
- **Facebook's Graph API** was more complex. The permissions model is confusing, and the data structure changes depending on what you're requesting. I spent hours debugging why some posts wouldn't show up—turns out I was missing a specific permission scope.
- **Instagram's API** was somewhere in between, but their rate limits were *brutal*. I hit the limit during testing more times than I'd like to admit.

**Lesson**: Read the docs thoroughly, and always check rate limits before you start building.

## 2. OAuth Is a Necessary Evil

I avoided implementing OAuth for as long as I could, hardcoding API keys and tokens during development. But when I wanted to actually *use* the dashboard for real accounts, I had to bite the bullet.

Setting up OAuth flows for three different providers taught me more about authentication than any tutorial ever could. The redirect URIs, state parameters, token exchanges—it all clicked once I got my hands dirty.

**Lesson**: Don't skip authentication. Build it properly from the start, even if it feels like overkill for a side project.

## 3. Caching Is Your Best Friend

Initially, every page load would make fresh API calls to all three services. This was:
- Slow (waiting for 3+ API responses)
- Wasteful (burning through rate limits)
- Unnecessary (social media doesn't update *that* fast)

I implemented a simple caching layer using **Redis** that stores feed data for 5 minutes. The difference was night and day. Page loads went from 3-4 seconds to under 500ms.

With Laravel's cache set up to use Redis, the whole thing is only a few lines:

```php
$tweets = Cache::remember('feed.twitter.' . $user->id, 5, function () use ($twitter) {
    return $twitter->getHomeTimeline();
});
```

The first request in any 5 minute window calls the API and stores the result. Every request after that comes straight out of Redis until it expires.

**Lesson**: Cache aggressively. Your users (and the API providers) will thank you.

## 4. Side Projects Don't Need to Be Perfect

I'm a perfectionist, and I kept adding "just one more feature" before launching. A better UI. Dark mode. Filtering by hashtags. Analytics. The list kept growing.

Eventually, I realised: **it's a side project**. It doesn't need to be perfect. It just needs to work well enough to be useful and teach me something.

I shipped it with a basic UI and core functionality. I can always iterate later.

**Lesson**: Ship early, iterate often. Don't let perfect be the enemy of done.

## 5. Building Something Real Is Different from Tutorials

I've done countless tutorials on API integration, but building this dashboard was different. Real projects have:
- **Error handling**: What happens when an API is down? When a token expires?
- **Edge cases**: What if a user has no Instagram posts? What if a tweet contains special characters that break your parser?
- **Performance concerns**: How do you handle 500+ posts efficiently?

Tutorials gloss over these details. Real projects force you to confront them.

The simplest rule I ended up with was: one broken feed should never break the whole dashboard. Each provider gets fetched on its own, and if it fails, the other two still show up:

```php
try {
    $instagram = $this->instagram->getFeed();
} catch (Exception $e) {
    Log::warning('Instagram feed failed: ' . $e->getMessage());
    $instagram = array(); // show the other feeds anyway
}
```

**Lesson**: Build real projects. The messy, unglamorous parts are where the real learning happens.

## 6. The Tech Stack Matters Less Than You Think

I built this with **PHP** (Laravel) on the backend and **vanilla JavaScript** with a bit of jQuery on the frontend. Not the trendiest stack, but it worked.

I spent way too much time at the start debating whether I should use Node.js, or if I should try out Angular. In the end, I went with what I knew, and it was the right call. I finished the project instead of getting stuck in tutorial hell learning a new framework.

**Lesson**: Use what you know. You can always refactor or rebuild with new tech later.

## Final Thoughts

This project taught me more than any course or tutorial ever could. It forced me to:
- Debug real API issues
- Handle authentication properly
- Think about performance and caching
- Ship something imperfect

If you're thinking about starting a side project, **just start**. Pick something small, something you'd actually use, and build it. You'll learn more than you expect.

Now, onto the next project...
