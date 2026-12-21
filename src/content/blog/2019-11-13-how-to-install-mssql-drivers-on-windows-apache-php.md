---
title: "How to Install SQL Server Drivers for Apache and PHP on Windows"
date: 2019-11-13
tags: ["PHP", "SQL Server", "Windows", "Apache", "Tutorial", "Web Development"]
description: A step-by-step guide to installing Microsoft's Drivers for PHP for SQL Server (sqlsrv and pdo_sqlsrv) on Apache for Windows, and fixing the common errors.
archived: true
---

If you're getting errors in your PHP application when running `sqlsrv_` functions (like `sqlsrv_connect()` or `sqlsrv_query()`), it's likely because the drivers aren't configured or installed in your Apache environment. The classic one is:

```text
Fatal error: Uncaught Error: Call to undefined function sqlsrv_connect()
```

Installing these drivers is straightforward if you have a guide, which is exactly what this post aims to provide.

<!--more-->

## What you're installing

Microsoft provides two PHP extensions for SQL Server:

- **`sqlsrv`**: the `sqlsrv_*` functions.
- **`pdo_sqlsrv`**: a driver for PHP's PDO, so you can use `new PDO("sqlsrv:...")`. If your app (or framework, like Laravel) uses PDO, this is the one you need.

Both of them rely on the **Microsoft ODBC Driver for SQL Server** being installed on the machine too. This is the step people most often miss.

## Matching Your Environment

When installing extensions, you MUST ensure that all compilation parameters match your specific environment. Look out for:

- PHP version (e.g. 7.3)
- Architecture (x64 vs x86)
- Compiler (VC11, VC14, VC15)
- Thread Safety (TS vs NTS)

You can find all of this info by creating a `phpinfo.php` file:

```php
<?php
phpinfo();
```

Open it in your browser and look for **PHP Version**, **Architecture**, **Compiler** and **Thread Safety** near the top. If you're running PHP as an Apache module (`mod_php`), it'll be the Thread Safe (TS) build. Delete the file when you're done: you don't want it on a live server.

## Installation Steps

1. **Install the ODBC driver.** Download and install the [Microsoft ODBC Driver for SQL Server](https://docs.microsoft.com/en-us/sql/connect/odbc/download-odbc-driver-for-sql-server) (version 17 at the time of writing).
2. **Download the PHP drivers.** Get the official [Microsoft Drivers for PHP for SQL Server](https://docs.microsoft.com/en-us/sql/connect/php/download-drivers-php-sql-server) that match your PHP version. The download is a self-extracting file containing DLLs for each combination of PHP version, architecture, and thread safety.
3. **Locate your extension directory.** Check your `php.ini` for the `extension_dir` setting (e.g. `C:/php/ext`). The `phpinfo()` page also shows which `php.ini` is being used, under "Loaded Configuration File". Make sure you edit that one!
4. **Copy the DLLs.** Copy the matching `.dll` files into that directory. For PHP 7.3, 64-bit, thread safe, that's `php_sqlsrv_73_ts_x64.dll` and `php_pdo_sqlsrv_73_ts_x64.dll`.
5. **Update php.ini.** Add the extensions to your configuration file:

```ini
extension=php_sqlsrv_73_ts_x64.dll
extension=php_pdo_sqlsrv_73_ts_x64.dll
```

6. **Restart Apache.** This is a crucial step that many forget!

```bash
httpd.exe -k restart
```

If everything is correct, you should now see `sqlsrv` and `pdo_sqlsrv` listed in your `phpinfo()` output.

## Test the connection

```php
<?php
$serverName = "localhost\\SQLEXPRESS";
$options = [
    "Database" => "MyDatabase",
    "UID" => "my_user",
    "PWD" => "my_password",
];

$conn = sqlsrv_connect($serverName, $options);

if ($conn === false) {
    print_r(sqlsrv_errors());
} else {
    echo "Connected!";
}
```

## Troubleshooting

- **The extension doesn't show up in `phpinfo()`.** Check the Apache error log. A wrong DLL (wrong version, architecture, or thread safety) will usually fail to load with a "module not found" or "unable to load dynamic library" warning.
- **"This extension requires the Microsoft ODBC Driver for SQL Server"**. Install the ODBC driver (step 1), matching the architecture of your PHP build.
- **It works in the browser but not on the command line** (or the other way round). The CLI can use a different `php.ini`. Run `php --ini` to see which one.
