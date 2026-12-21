---
title: How to loop over any collection type in Jekyll
date: 2018-03-10
tags: ["Jekyll", "Liquid", "Static Site Generators", "Frontend", "Web Development"]
description: A quick guide on how to iterate through every collection in Jekyll (and the documents inside them) using Liquid.
archived: true
---

Jekyll collections are brilliant for organising content that isn't a blog post: projects, portfolio pieces, tutorials, you name it. But what if you want one page that lists *everything*, without hard-coding the name of every collection? Here's how to loop over all of them with Liquid.

<!--more-->

<div class="card mb-3">
<img class="card-img-top" src="/static/img/jekyll-logo.png" alt="The Jekyll logo" />
<div class="card-body bg-light">
<div class="card-text">Jekyll, a static site generator.</div>
</div>
</div>

(Side note: the image above is a Bootstrap 4 card written in plain HTML, right in the middle of a Markdown post. Jekyll is perfectly happy for you to mix the two.)

## A quick recap: what's a collection?

Collections are defined in your `_config.yml`. Each one gets its own folder starting with an underscore:

```yaml
collections:
  projects:
    output: true
  portfolio:
    output: true
```

So `_projects/` and `_portfolio/` now hold Markdown files, just like `_posts/` does for your blog.

## Looping over every collection

Jekyll exposes all of your collections through `site.collections`. Each item has a `label` (the collection's name) and `docs` (the documents inside it). Here's the basic loop:

```liquid
{% for collection in site.collections %}
  {% assign name = collection.label %}
  <section>
    <h1>{{ name }}</h1>
  </section>
{% endfor %}
```

That prints a heading for every collection on your site.

## Listing the documents too

A heading on its own isn't much use, so let's list what's inside each collection as well:

```liquid
{% for collection in site.collections %}
  <section>
    <h2>{{ collection.label | capitalize }}</h2>
    <ul>
      {% for doc in collection.docs %}
        <li><a href="{{ doc.url | relative_url }}">{{ doc.title }}</a></li>
      {% endfor %}
    </ul>
  </section>
{% endfor %}
```

## Gotcha: posts are a collection too

Since Jekyll 3, your blog posts are also a collection, labelled `posts`. If you only want your *custom* collections, skip it:

```liquid
{% for collection in site.collections %}
  {% if collection.label == "posts" %}{% continue %}{% endif %}
  ...
{% endfor %}
```

## Where is this useful?

- **A sitemap page** that lists every piece of content on your site.
- **A search index**, by looping over everything and outputting JSON.
- **An archive page** that grows automatically whenever you add a new collection to `_config.yml`.

That's pretty much it. No plugins required, just a couple of Liquid loops!
