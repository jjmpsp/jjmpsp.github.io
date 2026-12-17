---
title: "Scraping the Web the Old Way: PHP Simple HTML DOM Parser"
description: "Before headless browsers, we had to parse HTML manually. It was messy, but it worked."
date: "2018-03-22"
tags: ["PHP", "Scraping", "Legacy", "Automation"]
archived: true
---

I needed to extract some pricing data from a competitor's site for a client report. The site didn't have an API (of course).

I turned to my trusty tool: **PHP Simple HTML DOM Parser**.

<!--more-->

### What is it?

Simple HTML DOM is a single PHP file that reads a page of HTML and lets you find things in it using CSS-style selectors, a bit like jQuery does in the browser. No extensions to install, no build step. Download `simple_html_dom.php`, include it, and off you go.

### The basics

It's not pretty. It loads the entire DOM into memory, which crashes if you try to parse a massive page on a small VPS. But for grabbing a text string inside a specific `div.price`, it's incredibly easy.

```php
$html = file_get_html('http://www.example.com/');
foreach($html->find('div.price') as $element) {
       echo $element->plaintext . '<br>';
}
```

That's it. Load the page, find the elements, read the text.

A few more selectors I end up using all the time:

```php
// The first matching element only (index 0)
$title = $html->find('h1.product-title', 0)->plaintext;

// Attributes
foreach ($html->find('a.product-link') as $link) {
    echo $link->href . PHP_EOL;
}

// Elements inside other elements
foreach ($html->find('table.prices tr') as $row) {
    $name  = $row->find('td', 0)->plaintext;
    $price = $row->find('td', 1)->plaintext;
}
```

### Things that will bite you

- **Memory leaks.** If you're scraping lots of pages in a loop, call `$html->clear()` and `unset($html)` when you're done with each one. Otherwise memory usage just keeps climbing until PHP gives up.
- **Missing elements.** `find('...', 0)` returns `null` if nothing matches, and calling `->plaintext` on `null` is a fatal error. Check before you use it.
- **Whitespace and entities.** `plaintext` gives you exactly what's in the HTML, so you'll often need `trim()` and `html_entity_decode()` to tidy it up.
- **Layouts change.** The day the site redesigns, your selectors stop matching. Scrapers need babysitting.

### Be a good citizen

Just because you *can* scrape a page doesn't mean you should hammer it:

- Check the site's `robots.txt` and terms first.
- Add a delay between requests (`sleep(1)` goes a long way).
- Cache what you've downloaded so you're not fetching the same page twice while you're developing.
- Only take what you actually need.

### Is it still the right tool?

For small jobs, I think so. If you want something more robust, PHP's built-in `DOMDocument` with `DOMXPath` is faster and uses less memory, and libraries like Goutte wrap Symfony's DomCrawler with a nicer API. And if the content only appears after JavaScript has run, none of these will help. That's when you need a real (headless) browser.

But for this job? No JavaScript execution. No waiting for AJAX. Just raw HTML parsing. It feels almost nostalgic in an era where everyone is spinning up Headless Chrome instances just to read a paragraph of text.
