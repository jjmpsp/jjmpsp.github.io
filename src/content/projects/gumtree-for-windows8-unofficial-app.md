---
title: Gumtree for Windows 8 (Unofficial Windows 8 app)
description: An unofficial Windows 8 app for searching and responding to Gumtree ads in your local area, built in C# during the Windows 8 beta.
tags: ["Windows 8", "C#", "XML"]
---

## Introduction

When the first Windows 8 beta was released, I began writing Windows 8 apps for fun. I made this Gumtree client for searching and responding to ads in a local area. The app was built in C# and made use of web requests and an XML parser to display data.

## How it worked

The app made web requests to fetch listings as XML, then parsed that XML into objects (title, price, location, description and so on) that the app could display in a Windows 8 style layout. In C#, that kind of parsing is pleasantly short with LINQ to XML. For example, for an RSS-style feed of ads:

```csharp
var doc = XDocument.Parse(xml);

var ads = doc.Descendants("item")
    .Select(item => new Ad
    {
        Title = (string)item.Element("title"),
        Link = (string)item.Element("link"),
        Description = (string)item.Element("description"),
    })
    .ToList();
```

*This was an unofficial app, and isn't affiliated with Gumtree.*
