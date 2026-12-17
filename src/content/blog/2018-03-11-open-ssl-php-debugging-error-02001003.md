---
title: Debugging OpenSSL Error 02001003 in PHP 
date: 2018-03-11
tags: ["PHP", "OpenSSL", "Debugging", "Security", "Errors"]
description: A guide to troubleshooting common OpenSSL file path errors in PHP environments.
archived: true
---

```
error:02001003:system library:fopen:No such process
```

<!--more-->

Today I've been working on a feature which requires secure communication. For this, a Public/Private keypair generation process is used to facilitate encrypted data exchange.

The OpenSSL library is a really good library for this purpose, but its implementation with PHP can be tricky because the PHP extension is essentially a wrapper around the underlying OpenSSL library. This makes it extremely hard to pinpoint errors when the library fails to find configuration files or certificates.

In the script I've been developing I kept seeing the following errors:

```
Creation of Private Certificate failed.
error:02001003:system library:fopen:No such process
error:2006D080:BIO routines:BIO_new_file:no such file
error:0E064002:configuration file routines:CONF_load:system lib
```

After hours of searching the internet and debugging various scripts in multiple environments, I found that the issue almost always boils down to the `openssl.cnf` (configuration) file not being found by the PHP process.

### So how do you debug such an issue with OpenSSL in PHP?

The first thing you should do is check where PHP *thinks* the configuration file should be. You can do this by running:

```php
phpinfo();
```

Inside the `phpinfo()` output, look for the OpenSSL section and note the "Openssl default config" path.

**Remember**, this information should never be hosted on a production server as it reveals details about your server structure.

If you can't see the issue there, turn on full error reporting:

```php
error_reporting(E_ALL);
ini_set('display_errors', '1');
```

Now if you run your OpenSSL script again, you might see more descriptive warnings indicating exactly which file path is failing.

### Read the whole OpenSSL error queue

Here's something that confused me for ages. OpenSSL doesn't just keep the last error, it keeps a *queue* of them. `openssl_error_string()` only returns one message at a time, so call it in a loop to see everything:

```php
while ($message = openssl_error_string()) {
    echo $message . PHP_EOL;
}
```

The queue also isn't cleared between calls, so an error from an *earlier* OpenSSL function can show up later and send you looking in completely the wrong place. Empty the queue right before the call you're debugging (run the loop above once and throw the output away), then check it again straight after.

### The Fix

The 02001003 error is almost always a file-not-found error (despite the confusing "No such process" message). To fix it, you need to explicitly tell PHP where the `openssl.cnf` file is located by setting the `OPENSSL_CONF` environment variable.

In your PHP script, you can do this:

```php
$config = array(
    "config" => "C:/path/to/openssl.cnf",
    "private_key_bits" => 2048,
    "private_key_type" => OPENSSL_KEYTYPE_RSA,
);
$res = openssl_pkey_new($config);
```

Or set the environment variable before calling any OpenSSL functions:

```php
putenv('OPENSSL_CONF=C:/path/to/openssl.cnf');
```

Or globally in your Apache/Nginx config. Once the path is correct, the "No such process" errors should vanish!

### Quick checklist

- Does the `openssl.cnf` file actually exist at the path PHP is using?
- Can the user your web server runs as (e.g. `www-data`, or `IUSR` on IIS) read it?
- On Windows, are you using forward slashes, or properly escaped backslashes?
- Is the command line PHP using a different `php.ini` to your web server? Run `php --ini` to check. This one gets me every time: the script works in the terminal and fails in the browser (or the other way round).
