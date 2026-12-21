---
title: "Understanding Two-Way Data Binding in AngularJS"
description: "The magic of ng-model and why I might never touch jQuery for forms again."
date: "2015-03-12"
tags: ["JavaScript", "AngularJS", "Frontend", "Frameworks", "Web Development"]
archived: true
---

I finally took the plunge into **AngularJS** (the Google framework everyone is talking about).

The first time I typed into an input field with `ng-model="name"` and saw `{{name}}` update instantly on the screen without writing a single event listener... my mind was blown.

<!--more-->

## What is two-way data binding?

In jQuery land, keeping your page and your data in sync is your job. Something changes in the data? Update the DOM. Someone types into a box? Read the value and update the data. Forget one of those and your page shows something different to what your code thinks is going on.

With two-way data binding, Angular does that syncing for you, in both directions:

- change the data in your JavaScript, and the page updates;
- change the input on the page, and the data updates.

Here's the smallest example I can think of:

```html
<div ng-app>
  <input type="text" ng-model="name" placeholder="What's your name?">
  <h1>Hello {{name}}!</h1>
</div>
```

That's it. No `$('input').on('keyup', ...)`, no `.text()`. Type in the box and the heading changes as you type.

## MVC within the Browser

Directives like `ng-repeat` make displaying lists incredibly easy compared to the concatenation loops I used to write:

```html
<div ng-controller="TodoController">
  <ul>
    <li ng-repeat="todo in todos">
      <input type="checkbox" ng-model="todo.done"> {{todo.title}}
    </li>
  </ul>

  <form ng-submit="addTodo()">
    <input type="text" ng-model="newTodo">
    <button type="submit">Add</button>
  </form>
</div>
```

```javascript
angular.module('todoApp', [])
  .controller('TodoController', function ($scope) {
    $scope.todos = [
      { title: 'Learn Angular', done: false },
      { title: 'Shelve jQuery', done: false }
    ];

    $scope.addTodo = function () {
      $scope.todos.push({ title: $scope.newTodo, done: false });
      $scope.newTodo = '';
    };
  });
```

Notice there's no DOM code at all in the controller. It just changes an array, and the list on the page takes care of itself.

Dependency Injection for services feels robust (very reminiscent of my backend PHP/Java work). Need to make an HTTP request? Just ask for `$http` in your function's arguments and Angular hands it to you:

```javascript
.controller('UserController', function ($scope, $http) {
  $http.get('/api/users').success(function (users) {
    $scope.users = users;
  });
});
```

## Performance Concerns?

I've heard people mention "digest cycles" and performance issues if you have too many watchers.

From what I understand, every `{{binding}}` and `ng-model` on the page creates a *watcher*. Whenever something might have changed (a click, a keypress, an HTTP response), Angular runs a digest cycle and checks every watcher to see if its value is different. A few hundred watchers is no problem, but a huge table with thousands of bindings can start to feel sluggish.

A couple of things I'm keeping in mind:

- Use one-time bindings (`{{::name}}`, new in Angular 1.3) for things that never change after they're loaded.
- Use `track by` in `ng-repeat` so Angular doesn't rebuild the whole list when the data refreshes.
- Don't put massive datasets on the page all at once. Paginate them!

I haven't hit that yet, but I'm building a relatively small CRUD app. The productivity boost relative to manually syncing the DOM with my data object is undeniable.

## So long, jQuery (sort of)

I'm officially putting jQuery on the shelf for application logic. It's still useful for plugins, but Angular owns the DOM now.

Have you made the switch yet? Or are you still happily writing `$(document).ready()`?
