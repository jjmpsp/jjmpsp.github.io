---
title: "Taming JavaScript Structure with Backbone.js and Marionette"
description: "My experience moving from jQuery soup to structured MVC applications using Backbone and Marionette."
date: "2013-08-15"
tags: ["JavaScript", "Backbone.js", "Marionette", "MVC", "Frontend", "Web Development"]
archived: true
---

I've been building websites with **jQuery** for years. It's great for simple DOM manipulation - `$('.my-div').hide()`, `$('.btn').click(...)` - it gets the job done. But recently, as my client projects have grown into full-blown web applications, my `scripts.js` file has turned into a 2,000-line monster of spaghetti code.

Enter **Backbone.js**.

<!--more-->

## The problem with jQuery soup

Don't get me wrong, jQuery is brilliant at what it does. The problem is that it doesn't tell you *how* to organise anything. So you end up with code like this scattered all over the place:

```javascript
$('.add-item').click(function () {
    var name = $('#item-name').val();
    $.post('/items', { name: name }, function (item) {
        $('#item-list').append('<li data-id="' + item.id + '">' + item.name + '</li>');
        $('#item-count').text($('#item-list li').length);
    });
});
```

It works, but your data lives in the DOM, the HTML is glued together with strings, and every time something changes you have to remember every other bit of the page that needs updating. Multiply that by a few dozen features and you've got the monster I mentioned above.

## What Backbone gives you

Backbone promises to bring *Model-View-Controller (MVC)* structure to the frontend. In practice it gives you a handful of building blocks:

- **Models** hold your data and talk to your server's REST API.
- **Collections** are ordered lists of models (with handy helpers like `fetch()`, `where()` and `sortBy()` thanks to Underscore).
- **Views** render a chunk of the page and listen for events.
- **Routers** map URLs to bits of your app, so the back button actually works.

The big idea is that your data lives in models, and views *listen* to those models. Change the model and the view updates itself:

```javascript
var Item = Backbone.Model.extend({ urlRoot: '/items' });

var ItemView = Backbone.View.extend({
    tagName: 'li',
    template: _.template($('#item-template').html()),

    initialize: function () {
        this.listenTo(this.model, 'change', this.render);
    },

    render: function () {
        this.$el.html(this.template(this.model.toJSON()));
        return this;
    }
});
```

Much nicer. But I must admit, trying to manually manage Views and avoid memory leaks ("zombie views") was a nightmare at first. If you replace a view without unbinding its events, the old one hangs around in memory and keeps reacting to model changes. You end up writing the same "close this view properly" code over and over again.

## Why Marionette?

Then I found **Marionette.js**. It sits on top of Backbone and solves so many boilerplate issues.

- **Regions:** Finally, a logical way to manage where views render.
- **ItemView vs CollectionView:** Makes rendering lists trivial.
- **Garbage Collection:** It automatically cleans up event listeners when a view is destroyed. Thank goodness.

Here's what a list looks like with Marionette. Compare it to the jQuery snippet at the top of this post:

```javascript
var App = new Backbone.Marionette.Application();

App.addRegions({
    mainRegion: '#main'
});

var ItemView = Backbone.Marionette.ItemView.extend({
    tagName: 'li',
    template: '#item-template'
});

var ItemListView = Backbone.Marionette.CollectionView.extend({
    tagName: 'ul',
    itemView: ItemView
});

App.addInitializer(function () {
    var items = new Backbone.Collection([], { url: '/items' });
    App.mainRegion.show(new ItemListView({ collection: items }));
    items.fetch();
});

App.start();
```

There's no manual rendering of each item, no string concatenation, and no clean-up code. When I call `App.mainRegion.show()` with a different view later on, Marionette closes the old one and unbinds its events for me. That alone has saved me hours of head-scratching.

## Is it worth it?

I'm currently rebuilding a dashboard for a client using this stack. It feels overkill for a simple site, but for this complex app, having a dedicated 'Model' for my data and a 'View' for the UI logic is a lifesaver.

My rule of thumb at the moment:

- **A brochure site with a couple of sliders?** Stick with jQuery. Seriously, don't over-engineer it.
- **Anything where data changes on the page without a reload?** Backbone, and probably Marionette too.

The learning curve is real, but once it clicks you'll never want to go back to a 2,000-line `scripts.js` again.

Is anyone else using this? Or are you all moving to this new thing called **AngularJS**?
