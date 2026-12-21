---
title: Top 5 security flaws within websites and how to prevent them
date: 2014-03-15
updated: 2026-12-17
tags: ["security", "Web Development", "hacking", "pentesting", "best practices"]
description: Five common website security flaws I kept seeing in 2014 (directory traversal, SQL injection, IDOR, XSS, and sloppy testing) and how to prevent them.
archived: true
---

[![Web exploits](/static/img/posts/top-5-security-flaws-within-websites/web-exploits.png)](/static/img/posts/top-5-security-flaws-within-websites/web-exploits.png)

So we're now into 2014 and websites are starting to become way more advanced by implementing new technologies such as AJAX, fancy web forms, and even web sockets. However, little do webmasters realise that they're opening a space for huge security flaws within their websites / web applications / web services for malicious hackers to take advantage of.

It could be that a hacker wants to take down your service just for the fun of it, or maybe you've become a serious business competitor of theirs and so they want to take down your service as soon as possible so they start making more sales. Or maybe a hacker just thinks they have balls because they can actually do this kinda thing behind a keyboard - when in fact they'd probably soil themselves right in front of you if you tracked them down and confronted them asking why they hacked your website :p

<!--more-->

There are many reasons why you should be extremely cautious about web security, but that isn't what this post is about - so let's move on.

In this post I will discuss the top 5 security flaws I see way too often on the web. I will also give some pointers on how to learn more about these exploits and fix them so your web applications no longer get hacked.

## Security flaw #5: Ajax security exploits

Ajax is a cool technology, but one major problem with it is that people who are implementing it into their websites don't really understand some of the potential security flaws that pop up from using it. An Ajax request is just a normal HTTP request. Anyone can open their browser's developer tools, see exactly what your page is sending, change it, and send it again. So anything your backend receives, whether it came from a form, a cookie, or an Ajax call, has to be treated as untrusted.

One rule when creating backend systems:

> Never allow user input… If you do, clean the input or do some sort of error checking with it so that it isn't possible for users to perform malicious operations on your web server!

You should always keep this rule in mind when developing backend code.

### Sample Ajax exploit vulnerability

Recently, I was messing around with a pretty cool theme changer I found on a website showing off HTML 5 and CSS3 website designs. The website itself looked fantastic, but its coding turned out to be a nightmare… I decided to take a look at how the theme changer worked, and to my surprise, it turned out that it sent out an Ajax request that set a cookie, followed by another Ajax request to read a PHP file directly from the server's disk, included it into the page so that the PHP pre-processor rendered it on the fly and then used JavaScript to append the rendered HTML to the page's DOM. **This may seem like a clever method of creating such a script, but this is extremely unsafe**.

I was able to perform a [Directory Traversal Attack](http://en.wikipedia.org/wiki/Directory_traversal_attack) on the server and display the entire contents of it just by going up a few directories. **A hacker could do a lot with information about your server, and could potentially screw things up so you have no option but to completely rebuild your server.**

Assuming the vulnerable script looked something like this:

```php
<?php
$template = 'html5-green-theme.php';
if (isset($_COOKIE['TEMPLATE']))
    $template = $_COOKIE['TEMPLATE'];
include ("/home/users/username/public/templates/" . $template);
?>
```

I could send the following HTTP web request along with a modified cookie (making the server think that this is a genuine request):

```http
GET /vulnerable-script.php HTTP/1.0
Cookie: TEMPLATE=../../../../../../../../../etc/passwd
```

Boom! We are now able to read any file on a server, or display users of the server - making it easier for us to hack other things. Each `../` moves up one folder, so with enough of them you end up at the root of the server and can walk back down to anything you like.

### How to fix it

Just don't use a cookie for implementing this type of functionality. A simple solution to this problem would be just storing the source of the HTML file in a database field, rather than reading the file directly from a disk.

If you must use an include in this way though, only allow names you already know about. A whitelist is much safer than trying to strip out dodgy characters:

```php
<?php
$themes = array('green', 'blue', 'red');
$theme = isset($_COOKIE['TEMPLATE']) ? $_COOKIE['TEMPLATE'] : 'green';

if (!in_array($theme, $themes, true)) {
    $theme = 'green';
}

include "/home/users/username/public/templates/html5-{$theme}-theme.php";
?>
```

Now the worst a visitor can do by editing their cookie is pick a theme that already exists.

## Security flaw #4: SQL injections

One of the most common attacks on websites is SQL injections. You'd think by now that they'd finally start to disappear, but people still tend to forget about them or use deprecated functions (functions that should no longer be used as there are better solutions available) and so huge security holes are opened up to user & application data!

### What does an SQL injection look like?

There is a fantastic wiki entry on [SQL injections](http://en.wikipedia.org/wiki/SQL_injection), so I'm not going to go into every variation here.

All I'm saying is don't create queries like this, or you're just asking for trouble:

```php
$sql = "SELECT * FROM users WHERE email = '$someVariable'";
```

Why you ask? If someone types `' OR '1'='1` into the email box, your query becomes:

```sql
SELECT * FROM users WHERE email = '' OR '1'='1'
```

That condition is always true, so the query returns every user in the table. And that's one of the *friendlier* things an attacker can do with it. Read the wiki entry, it'll explain the rest way better than I will.

### How to fix SQL injection security flaws

- **Use prepared statements for your queries.** Prepared statements are safer than using the standard `mysql_*()` functions because the query and the user's data are sent to the database separately, so the data can never be treated as part of the SQL. PDO is an Object Orientated abstraction of native database drivers, so it's compatible with many database technologies (not just MySQL). This makes managing your code easier if you ever decide to port your script for another DBMS software.

```php
// Instantiate a new PDO object
$db = new PDO('mysql:dbname=user_management;host=localhost', $user, $password);
// Prepare a query with a named placeholder
$statement = $db->prepare('SELECT * FROM users WHERE email = :email');
// Execute the query, passing in the parameters to replace
$statement->execute(array(':email' => $email));
// Fetch results as an array
$results = $statement->fetchAll();
```

- **Turn off errors from the PHP configuration**, or just be lazy and use the following code at the top of your source files:

```php
<?php
error_reporting(0);
?>
```

This stops people from seeing that a table doesn't exist, and so it makes it harder to 'guess' table names or perform [blind SQL injection attacks](https://www.owasp.org/index.php/Blind_SQL_Injection).

- **Don't make your table names really obvious.** E.g. 'tbl_passwords' is more likely to be guessed in a few tries, compared to 'super_long_table_name_passwords'. This obviously adds some complexity to your website / web application, but it really does make it harder for hackers to perform blind SQL injection attacks on your service - if they ever do find a vulnerability within it.

- **Hash passwords and encrypt sensitive data.** This is a no brainer really, but older systems still tend to store data in plain text! I actually gained entry into a pretty big education system created by my local council a few years ago. I only did this to prove a point that it could be done - I was however rather shocked to find plaintext passwords displayed in their database along with my personal email address! This really made me up my game with security of data. Oh and they promised me an award for finding this exploit too - which I never got… Awww. 🙁

## Security flaw #3: Dynamically coding user IDs into forms

A lot of people will wonder why this 'exploit' is even at number 3 within this list, but believe it or not, I tend to see this a lot whilst browsing website source code. Allow me to demonstrate.

Assuming we have the following exploitable HTML form:

```html
<form action="update-email.php" method="POST">
    <input type="text" name="new_email">
    <input type="hidden" name="user_id" value="3373">
    <input type="submit" value="Update my email address">
</form>
```

It looks harmless, right? Wrong. "Hidden" fields aren't hidden at all, they just don't get drawn on the page. Anyone can view the source or open the developer tools and change `3373` to any other number. By having that 'user_id' field in there, you are basically allowing anyone to change anyone else's email address.

So what, you're saying? It's just an email address linked to my account, right? Yeah possibly (depending on your system) but does your website contain a recover password function too? If it does, you've just allowed anyone to gain access to another user's account in seconds!

Even **Facebook** were vulnerable to this type of attack a few months ago! Crazy right? You'll be happy to know that the exploit doesn't work any longer, but you can [read about how this hack happened on the exploit author's blog.](http://blog.fin1te.net/post/53949849983/hijacking-a-facebook-account-with-sms)

### How do I prevent these types of hacks within my system?

- Don't include a user_id field within forms!
- Depend on a session instead. The server already knows who is logged in, so use that:

```php
<?php
session_start();
$userId = $_SESSION['user_id']; // set when the user logged in, never from the form
?>
```

- If a page really does need to act on another record (for example an admin editing a user), always check on the server that the logged-in user is actually allowed to touch that record.

## Security flaw #2: Cross site scripting (XSS) attacks

Do you have a comment form on your website? Yes? Are you validating all inputs as much as possible? No? Well I suggest that you fix this right now as you are prone to users executing JavaScript on your page without your knowledge!

### Cross site scripting example

Imagine I posted the following string of text as a comment to a website:

```html
<script>
alert("Hello random user");
</script>
```

If the website doesn't prevent against XSS attacks then every visitor to that page would get a lovely alert box popping up saying "Hello random user".

By this point your website users are gonna be like "wuuut? how did that happen?" But in fact, this is actually just the start of the attack. An attacker could go way further than this and read a visitor's cookies with the following code:

```html
<script>
alert(document.cookie);
</script>
```

Swap that `alert()` for a request that sends `document.cookie` off to the attacker's own server, and they can steal your visitors' session cookies and log in as them.

I recently discovered a slightly more complicated exploit than this on a social networking website called [Unii](http://www.unii.com/). The funny thing is that I managed to trigger 380 calls of my exploited code in just a few hours! Now I'm not the type of person that would hack a website in this way, but I could have easily stolen 380+ accounts in no time. I reported this exploit to the website administrator and suggested a fix for them.

### How to prevent XSS (Cross Site Scripting)

Within PHP it's really simple. Just do this every time you're echoing a string that came from a user:

```php
<?php
$string = '<script>alert("Hello random user");</script>';
echo htmlspecialchars($string, ENT_QUOTES, 'UTF-8');
?>
```

That turns the `<` and `>` characters into `&lt;` and `&gt;`, so the browser shows the text instead of running it. A few extra tips:

- Escape when you *output*, not just when you save. You never know where data will be displayed later.
- Set your session cookie as `HttpOnly` so JavaScript can't read it, even if an XSS bug does slip through.
- If you allow some HTML in comments (bold, links, etc.), use a proper library like HTML Purifier rather than writing your own filter.

## Security flaw #1: Sloppy coding and lack of code testing

Yes, that's right. The main reason people are hacking your website is because you're just not testing your code enough before you release it to the wild.

Here are a few pointers that I have for people to create better code for the web:

- Create automated tests.
- Ask real people to test your application.
- Get a decent browser such as Google Chrome and use the network inspection tool to monitor traffic, ensuring no sensitive data is transferred between requests.
- Create a test site on another domain with the same server setup. Always remember to protect the test site from being accessed by non testers. A good way around this is creating an I.P whitelist.
- Always test the unexpected. Not everyone uses your system in the same way.
- Always add limits to functions. E.g. Why would a user need to guess their password 5 times in the space of 1 minute? Is there a bot trying to brute force account credentials?
- Always Google for multiple code examples and compare your code against them. If your code contains segments from each example you find, chances are it's going to be less prone to errors.
- Research information security every now and then. I like to keep an eye on the [Information Security website over at StackExchange](http://security.stackexchange.com/) and look at some of the questions people ask.

## Conclusion

Perfecting any sort of web project takes a lot of time and patience. I have been working on websites for over 6 years now and I still tend to find new ways of exploiting them.

Here's the whole list as a quick checklist you can run through before you launch:

| # | Flaw | Quick fix |
|---|------|-----------|
| 5 | Ajax / directory traversal | Never build file paths from user input; whitelist allowed values |
| 4 | SQL injection | Prepared statements (PDO), hash passwords |
| 3 | User IDs in forms | Use the session, check permissions on the server |
| 2 | Cross site scripting | Escape output with `htmlspecialchars()`, `HttpOnly` cookies |
| 1 | Sloppy coding | Test, test and test again |

Hopefully this post will inspire some of you to think more about your coding style and start writing better code to accommodate for some of the unusual (or unthought of) scenarios that I have pointed out above. You should use this post as a reference for when you're developing new ideas to accommodate for stopping some of the most common website attacks.

Of course there are many other exploits out there, but these are just some of the more common ones that I tend to come across within websites.

My next post will be a guide on how to create the perfect development workflow with GitHub and an Apache server without any user interaction. This post will also cover more security related aspects of web development, so if you liked this post be sure to check it out 🙂

Thanks for reading!

```text
DISCLAIMER: I only research security vulnerabilities for my own benefit. I am sharing this information with you so that you have a general security checklist for when developing new websites or services. You should not use these methods for performing unlawful attacks on vulnerable websites. Instead, you should notify webmasters of the security flaw(s) in their website and point them in the right direction on how to fix their coding mistakes. A link to this post would be a good starting point ;)
```

---

**Update (2026):** a few bits of this post have aged badly, so please don't copy them as they are:

- **Hiding errors:** rather than `error_reporting(0)`, set `display_errors = Off` and `log_errors = On` in `php.ini`. Visitors still can't see the errors, but you can.
- **Obscure table names** don't really protect anything. Prepared statements are the actual fix.
- **Hashing passwords:** use PHP's built-in `password_hash()` and `password_verify()` rather than MD5 or SHA1.
- **The old `mysql_*` functions** were removed in PHP 7. Use PDO or MySQLi.
- **Copying code from Google** is a risky way to judge if code is safe. The [OWASP Top 10](https://owasp.org/www-project-top-ten/) and OWASP Cheat Sheets are a much better reference.
