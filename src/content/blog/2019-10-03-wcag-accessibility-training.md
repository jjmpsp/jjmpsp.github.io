---
title: WCAG 2.1 accessibility training notes
date: 2019-10-03
tags: ["Accessibility", "WCAG", "UX", "Web Development"]
description: My notes from a Digital Accessibility Centre workshop on WCAG 2.1, organised by user group, with practical HTML and ARIA tips for making websites accessible.
archived: true
---

These are my notes from a training workshop run by the DAC (Digital Accessibility Centre).

Personally, I feel like I didn't learn a tremendous amount in this workshop but one thing that really stood out to me is seeing how a person with real disabilities makes use of technology to assist them with navigating a webpage.

<div class="card mb-3">
<img class="card-img-top" src="/static/img/posts/accessibility-training/disabled-logo.png" alt="The wheelchair accessibility symbol" />
<div class="card-body bg-light">
<div class="card-text">What people usually associate disability with...</div>
</div>
</div>

When disability is talked about, the average person usually thinks about one kind of disability only - a person who sits in a wheelchair and can't walk.
The truth is, someone does not need to be in a wheelchair to be disabled.

As website designers, we think about so many different factors, but often making sites accessible is at the bottom of our priority list.

Accessibility is ensuring that all web based platforms and applications are accessible to ALL regardless of ability or age.

<!--more-->

## Why it matters

- **It's the law.** In the UK, the Equality Act 2010 requires organisations to make reasonable adjustments for disabled people, and that includes websites. Getting it wrong can lead to legal action.
- **Public sector deadlines.** The Public Sector Bodies Accessibility Regulations 2018 require public sector websites to meet WCAG 2.1 AA, with an accessibility statement.
- **Positive PR**, which is especially important in healthcare.
- **It helps everyone.** Captions help people watching in a noisy room, good contrast helps people using their phone in bright sunlight, and clear language helps everyone.

## WCAG 2.1 in a nutshell

WCAG (the Web Content Accessibility Guidelines) is the W3C standard for web accessibility, with best practice design, techniques, and code samples. Version 2.1 has **13 guidelines** and **78 success criteria**, grouped under four **POUR** principles:

- **Perceivable:** users can see or hear the content (text alternatives, captions, contrast).
- **Operable:** users can use the interface (keyboard access, enough time, no seizure triggers).
- **Understandable:** content and behaviour make sense (readable text, predictable pages, help with errors).
- **Robust:** content works with current and future assistive technologies (valid, semantic code).

Each success criterion has a conformance level:

| Level | Meaning |
|---|---|
| **A** | The minimum. Highest priority: failing these blocks some users completely. |
| **AA** | The level most organisations (and the law) aim for. |
| **AAA** | The highest level. Lowest priority, and not always possible for all content. |

One thing that surprised me: accessibility ratings are done on a page-by-page basis, not for a whole website.

## The four user groups

The workshop split users into 4 basic groups:

- **Physical:** people with limited movement or dexterity.
- **Cognitive:** for example people with autism, Asperger's, or dyslexia.
- **Hearing:** people who are deaf from birth or have partial hearing loss.
- **Vision:** people with low vision or blindness.

## Assistive technologies

**Desktop:**
- VoiceOver (Mac) screen reader
- JAWS (Windows) screen reader
- NVDA (free Windows screen reader)
- Switch control / keyboard only
- Speech to text (Dragon NaturallySpeaking)
- Zoom / magnification

**Mobile:**
- Text to speech on Android (TalkBack) and iOS (VoiceOver)
- Speech to text on Android (S Voice) and iOS (Siri)
- Switch control on Android and iOS

If you've never tried one, turn on VoiceOver or NVDA and try to use your own website with your eyes closed. It's eye-opening (sorry).

## Low vision

Ziad (the speaker) only has 5% vision in his right eye. He said:

> Developers haven't made any difference – they've made THE DIFFERENCE

Ziad has regained independence thanks to assistive technology. People's lives are improved from this sort of work.

What to do:

- **Let people zoom.** Text may not be large enough to read, so users need to be able to resize and zoom into content. Never use `maximum-scale=1` or `user-scalable=no` in your viewport meta tag, as this completely disables zoom on mobile.
- **Check colour contrast.** The contrast between text and the background may not be sufficient. To meet **AA**, normal text needs a contrast ratio of at least **4.5:1** (3:1 for large text). **AAA** asks for **7:1**. Colour Contrast Analyser is a good free tool for checking this.
- **Don't use colour alone** to show something, like the currently selected item on a page. Add an icon, underline, or text, and ARIA attributes (like `aria-current`) for screen readers.
- **Don't move things around.** Do not cause content to update elsewhere on screen after selecting an item.
- **Avoid carousels.** They tend to cause problems for screen readers as they constantly read out text. If you have to use a carousel on a page, be sure to add a pause button.
- **Be careful with popups and modals.** They steal focus and are bad for screen readers (more on that below).

## Physical

- **Everything must work with a keyboard.** The Tab key moves between elements, and Space or Enter activates them.
- **Make the focus visible.** The focus outline should have a good contrast against the background. Light blue on blue is useless!
- **Use the right element.** Don't use buttons as links (or links as buttons). A link goes somewhere; a button does something. Screen readers and voice control treat them differently.
- **Voice control.** Dragon has a series of commands for interacting with webpage elements, e.g. "Click link" or "Click box", so visible labels need to match the accessible name.
- **CAPTCHAs** are not good at all for accessibility. If you must use one, provide a fallback.

## Cognitive

- Reading age may be lower. The **Flesch-Kincaid** readability test is a handy way to check how easy your text is to read.
- A busy page layout can be confusing. KISS (Keep It Simple, Stupid).
- Consider dyslexia: use a clear font, and stick to left-aligned text (justified text creates uneven gaps that are hard to read).
- People may be easily distracted by animation. Avoid flickering, blinking, and moving images.
- Avoid acronyms and abbreviations, or explain them (e.g. with the `<abbr>` element and a title).
- Use images *and* text. Just images are bad, and so are images of text.
- Anything that flashes more than 3 times per second can trigger seizures. Don't use it.

## Hearing

- Videos need captions.
  - **Open captions** are burned into the video, so they're always there for everybody.
  - **Closed captions (CC)** can be toggled on and off.
- On the web, captions are usually provided as a **WebVTT** (`.vtt`) file added to the HTML `<video>` element:

```html
<video controls src="intro.mp4">
<track kind="captions" src="intro.en.vtt" srclang="en" label="English">
</video>
```

## Blind users

Lots of practical tips here:

- **Popups:** let users know before opening a new layer or popup. When it appears, move focus into it and keep focus trapped inside it until it's closed.
- **Images:** all images need a valid `alt` attribute that describes the image in relevance to the content on the page. Decorative images should have an empty `alt=""`.
- **Hiding things:** `aria-hidden="true"` hides an element from assistive technology. A class like `sr-only` does the opposite: visually hidden, but read out by screen readers.
- **New windows:** if a link opens in a new window, show an icon and tell screen reader users (e.g. "opens in a new window").
- **Icon-only links:** a "go to first page" pagination link is read out as "two left chevrons" unless you give it a proper label. `aria-label` overrides the text on an element, which is really handy for this.
- **Downloads:** show the file type and size, e.g. "Annual report (PDF, 2MB)".
- **Skip links:** add a "Skip to main content" link at the top of the page so users don't have to tab through the whole menu every time.
- **Page titles:** use the format `{name of current page} – {name of website}`.
- **Links:** "View more" isn't descriptive. Use something like "View more vacancies at {CompanyName}".
- **Headings:** headings should be hierarchical (`h1`, then `h2`, then `h3`) and never empty. Don't pick a heading level because of how it looks: use CSS to style it.
- **Tables:** use a `<caption>` element to describe a table in the same way you would use a heading, and the `scope` attribute to distinguish between row and column headers.
- **Language:** set the language of the page, and of individual elements in another language, e.g. `lang="cy"` for Welsh content.

### Forms

- Use `<fieldset>` and `<legend>` for groups of related elements such as radio buttons and checkboxes.
- Use the `aria-invalid` attribute to mark fields with errors.
- Hint text is useful, as it can provide a real example. Link it with `aria-describedby`.
- Mobile number inputs: make it possible to enter spaces, or tell people they can't use them.
- Give users enough time to complete an action, and warn them before a session times out (while still keeping things secure).

Putting that together:

```html
<label for="mobile">Mobile number</label>
<div id="mobile-hint">For example, 07700 900 982</div>
<input id="mobile" type="tel" aria-describedby="mobile-hint mobile-error" aria-invalid="true">
<p id="mobile-error">Enter a mobile number in the correct format</p>
```

## HTML5 and ARIA

Use semantic HTML5 elements wherever you can. Screen readers use them to let users jump around the page:

- `<header>` for headers
- `<nav>` for navigation
- `<main>` for the main content
- `<section>` or `<article>` for sections of content
- `<aside>` for complementary information
- `<footer>` for the footer

Where HTML isn't enough, ARIA fills the gaps (see this [guide to using ARIA effectively with HTML5](https://www.sitepoint.com/how-to-use-aria-effectively-with-html5/)):

- `aria-current` for navigation, like breadcrumb trails and step processes.
- `aria-labelledby` points to other element ids to build a label.
- `aria-describedby` is useful for hint text. It's similar to `aria-label`, but read out differently by screen readers.
- `role="alert"` and `aria-live` regions read out changes straight away (great for form errors and status messages).
- `role="tab"` (with `tablist` and `tabpanel`) for tabbed interfaces.
- `aria-expanded` for things that open and close, like menus and accordions.

The first rule of ARIA, though: if a native HTML element does the job, use that instead.

## Testing

- **[axe](https://www.deque.com/axe/)** is a free Chrome extension for inspecting and validating accessibility issues, including ARIA labels.
- **SortSite** is a spidering tool that runs fully automated accessibility checks across a whole site.
- Automated tools only catch some issues. Along with automated testing, user acceptance testing (ideally with real users of assistive technology) is always helpful for testing UX and accessibility.
- Finally, provide an accessibility page on the website giving accessibility instructions and explaining any known issues.

Do you test your sites with a screen reader?
