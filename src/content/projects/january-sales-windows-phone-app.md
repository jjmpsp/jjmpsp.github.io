---
title: January Sales (Windows Phone app)
description: A simple Windows Phone app for working out sale prices and savings in pounds, dollars, or euros, with a slider for the discount percentage.
tags: ["Windows Phone", "Mobile App"]
problem: "Working out percentage discounts in your head during the sales is a pain."
outcome: "A calculator app: pick a currency, enter the price, slide to the discount, and see what you'll pay and how much you'll save."
---

## Introduction

January Sales is a Windows Phone app for calculating the prices of products inclusive of their sale value. Pick a currency, enter the original price, slide the bar to the discount, and it tells you what you'll pay and how much you're saving.

<div class="gallery gallery-phone">
<figure><img src="/static/img/projects/january-sales/screenshot1.png" alt="January Sales app: a sale percentage slider set to 10%, currency options for pounds, dollars, and euros, and an item price box" loading="lazy" /><figcaption>Choose the discount, currency, and price.</figcaption></figure>
<figure><img src="/static/img/projects/january-sales/screenshot2.png" alt="January Sales app showing a result: sale price £22.95, saving £2.55 off the original price" loading="lazy" /><figcaption>10% off £25.50: you pay £22.95 and save £2.55.</figcaption></figure>
</div>

## App description

(What was originally submitted to the app store.)

> With the upcoming sales happening, we all want to grab a bargain. However, working out percentage off calculations in your head can sometimes be a pain.
>
> With this simple to use app, you can get an instant calculation of how much an item will cost during a sale. All you have to do is simply input the price of the item, and slide the percentage bar to the value of the sale percentage.
>
> The app currently supports the Great British Pound (GBP) currency (£), the Dollar currency ($), and the Euro currency (€).
>
> Please leave a review if you would like any features added to this application in the future.
>
> Thanks for choosing 'January Sales'.

## How it works

The maths is simple, which is exactly why it makes a good first app:

```text
saving     = price × (percentage ÷ 100)
sale price = price − saving
```

So for an item costing £25.50 at 10% off, the saving is £2.55 and the sale price is £22.95. The price is entered as pounds and pence, in two separate boxes.
