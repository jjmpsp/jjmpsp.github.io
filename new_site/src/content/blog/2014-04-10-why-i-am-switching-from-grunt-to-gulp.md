---
title: "The Task Runner Wars: Why I'm Switching from Grunt to Gulp"
description: "Configuration vs Code. Why readable streams are winning me over."
date: "2014-04-10"
tags: ["Tooling", "JavaScript", "Grunt", "Gulp", "Build Tools"]
archived: true
---

For the last year, my `Gruntfile.js` has been the heart of my development workflow. It compiles my SASS, minifies my JS, and optimizes my images. But it's growing inconveniently large. Defining configuration objects for every single plugin is getting tedious.

I decided to try out **Gulp.js** this weekend.

### Streams over Config

The difference is night and day. With Grunt, I'm writing huge JSON-like configuration objects. With Gulp, I'm just writing JavaScript.

```javascript
// Gulp is just code!
gulp.task('scripts', function() {
  return gulp.src('src/js/*.js')
    .pipe(concat('all.js'))
    .pipe(uglify())
    .pipe(gulp.dest('dist/js'));
});
```

Using Node streams means files aren't constantly written to temp folders on disk between steps. It's noticeably faster on my machine.

### Is Grunt Dead?

Probably not yet. The plugin ecosystem for Grunt is massive. But frankly, writing code just feels more natural to me than writing configuration. I think I'm going to migrate my current project over to Gulp and see how it handles a larger codebase.

Has file I/O speed been an issue for you with Grunt?
