---
title: "Why Python is the King of Scraping: Beautiful Soup"
description: "Moving from Node.js to Python for scraping, just for the data processing ecosystem: a Requests, Beautiful Soup and pandas pipeline, with a full example."
date: "2021-06-10"
tags: ["Python", "Scraping", "BeautifulSoup", "Data"]
---

I love JavaScript, but when it comes to *processing* the data I scrape, Python just wins.

I've been experimenting with **Beautiful Soup (bs4)**. The syntax is so forgiving. It handles malformed HTML (which the web is full of) much better than the strict XML parsers I've used in other languages.

<!--more-->

### The Pipeline

My current workflow has shifted:

1. Use **Requests** to get the HTML (if no JS is needed).
2. Use **Beautiful Soup** to extract the data.
3. Use **pandas** to clean and export it to CSV/Excel.

Doing step 3 in Node.js always felt like I was fighting the language. In Python, it's a one-liner.

(If the page *does* need JavaScript to render its content, Requests won't see it. That's when I reach for a headless browser like [Puppeteer](/blog/2019-11-15-puppeteer-headless-chrome-automation.html).)

### Setting up

```bash
python -m venv venv
source venv/bin/activate   # venv\Scripts\activate on Windows
pip install requests beautifulsoup4 pandas openpyxl
```

### A full example

Here's the whole pipeline in one go: grab a page, pull out every product's name and price, clean it up, and save it.

```python
import requests
from bs4 import BeautifulSoup
import pandas as pd

url = "https://example.com/products"
headers = {"User-Agent": "Mozilla/5.0 (compatible; my-scraper)"}

# 1. Requests: get the HTML
response = requests.get(url, headers=headers, timeout=10)
response.raise_for_status()

# 2. Beautiful Soup: extract the data
soup = BeautifulSoup(response.text, "html.parser")

rows = []
for product in soup.select(".product"):
    name = product.select_one(".name")
    price = product.select_one(".price")
    rows.append({
        "name": name.get_text(strip=True) if name else None,
        "price": price.get_text(strip=True) if price else None,
    })

# 3. pandas: clean and export
df = pd.DataFrame(rows)
df["price"] = df["price"].str.replace("£", "").astype(float)
df = df.dropna().drop_duplicates()

df.to_csv("products.csv", index=False)
df.to_excel("products.xlsx", index=False)  # there's the one-liner!
```

### The Beautiful Soup bits worth knowing

- **`select()` and `select_one()`** take CSS selectors, so if you know CSS you already know how to find things.
- **`find()` and `find_all()`** are the older way, searching by tag name and attributes: `soup.find_all("a", class_="external")`.
- **`get_text(strip=True)`** gives you the text without all the whitespace.
- **`tag["href"]`** (or `tag.get("href")`) reads an attribute.
- **Pick your parser.** `html.parser` is built in. `lxml` is faster, and `html5lib` is the most forgiving with really broken HTML.

### Be a good citizen

- Check the site's terms of use and its `robots.txt` before you scrape it.
- Slow down: a `time.sleep()` between requests stops you hammering someone's server.
- If there's an official API, use that instead. It's more reliable than scraping anyway.

Do you scrape with Python or JavaScript?
