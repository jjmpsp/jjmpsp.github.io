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

The OpenSSL library is a really good library for this purpose, but its implementation with PHP can be tricky because the PHP extension is essentially a wrapper pointing to the underlying OpenSSL system binary. This makes it extremely hard to pinpoint errors when the binary fails to find configuration files or certificates.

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

Or globally in your Apache/Nginx config. Once the path is correct, the "No such process" errors should vanish!
