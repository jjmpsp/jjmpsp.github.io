---
title: "The Task Runner Wars: Why I'm Switching from Grunt to Gulp"
description: "Configuration vs Code. Why readable streams are winning me over."
date: "2014-04-10"
tags: ["Tooling", "JavaScript", "Grunt", "Gulp", "Build Tools", "Web Development"]
archived: true
---

For the last year, my `Gruntfile.js` has been the heart of my development workflow. It compiles my SASS, minifies my JS, and optimises my images. But it's growing inconveniently large. Defining configuration objects for every single plugin is getting tedious.

I decided to try out **Gulp.js** this weekend.

<!--more-->

## What a task runner actually does

If you've not used one before, a task runner is just a tool that does the boring, repetitive jobs for you every time you save a file. In my case that's:

- compiling SASS into CSS,
- joining all my JavaScript files into one and minifying it,
- optimising images so they're not massive, and
- watching my files so all of the above happens automatically.

Grunt and Gulp both do all of this. The difference is *how* you tell them to do it.

## The Grunt way: configuration

Here's roughly what joining and minifying my scripts looks like in Grunt:

```javascript
module.exports = function (grunt) {
  grunt.initConfig({
    concat: {
      dist: {
        src: ['src/js/*.js'],
        dest: 'tmp/all.js'
      }
    },
    uglify: {
      dist: {
        files: { 'dist/js/all.min.js': ['tmp/all.js'] }
      }
    }
  });

  grunt.loadNpmTasks('grunt-contrib-concat');
  grunt.loadNpmTasks('grunt-contrib-uglify');
  grunt.registerTask('scripts', ['concat', 'uglify']);
};
```

Every plugin gets its own block of config, and the steps talk to each other through files on disk (that `tmp/all.js` in the middle). Now imagine that for SASS, images, a dev server, live reload, and a watch task. You can see how my Gruntfile got out of hand.

## Streams over Config

The difference with Gulp is night and day. With Grunt, I'm writing huge JSON-like configuration objects. With Gulp, I'm just writing JavaScript.

```javascript
// Gulp is just code!
gulp.task('scripts', function() {
  return gulp.src('src/js/*.js')
    .pipe(concat('all.js'))
    .pipe(uglify())
    .pipe(gulp.dest('dist/js'));
});
```

You read it top to bottom: grab these files, join them, minify them, save them there. That's it.

Using Node streams means files aren't constantly written to temp folders on disk between steps. Each plugin takes the files in, does its thing, and passes them straight on to the next one in memory. It's noticeably faster on my machine.

Watching for changes is just as simple:

```javascript
gulp.task('watch', function () {
  gulp.watch('src/js/*.js', ['scripts']);
  gulp.watch('src/scss/*.scss', ['styles']);
});

gulp.task('default', ['styles', 'scripts', 'watch']);
```

Type `gulp` in the terminal and off it goes.

## Is Grunt Dead?

Probably not yet. The plugin ecosystem for Grunt is massive, and if your Gruntfile works and isn't driving you mad, there's no real reason to rip it out. Gulp also has a bit of a learning curve if you've never used streams before.

But frankly, writing code just feels more natural to me than writing configuration. When something goes wrong I can drop a `console.log()` in, or write a tiny bit of logic, instead of hunting through plugin docs for the right config option.

## My plan

I think I'm going to migrate my current project over to Gulp and see how it handles a larger codebase. I'm going to do it one task at a time (scripts first, then styles, then images) and keep the Gruntfile around until everything is ported, just in case.

Has file I/O speed been an issue for you with Grunt?
