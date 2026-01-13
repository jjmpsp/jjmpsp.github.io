---
title: "Scraping the Web the Old Way: PHP Simple HTML DOM Parser"
description: "Before headless browsers, we had to parse HTML manually. It was messy, but it worked."
date: "2018-03-22"
tags: ["PHP", "Scraping", "Legacy", "Automation"]
archived: true
---

I needed to extract some pricing data from a competitor's site for a client report. The site didn't have an API (of course).

I turned to my trusty tool: **PHP Simple HTML DOM Parser**.

It's not pretty. It loads the entire DOM into memory, which crashes if you try to parse a massive page on a small VPS. But for grabbing a text string inside a specific `div.price`, it's incredibly easy.

```php
$html = file_get_html('http://www.example.com/');
foreach($html->find('div.price') as $element) {
       echo $element->plaintext . '<br>';
}
```

No JavaScript execution. No waiting for AJAX. Just raw HTML parsing. It feels almost nostalgic in an era where everyone is spinning up Headless Chrome instances just to read a paragraph of text.
