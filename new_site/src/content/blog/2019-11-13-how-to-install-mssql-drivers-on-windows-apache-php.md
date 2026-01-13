---
title: "How to Install SQL Server Drivers for Apache and PHP on Windows"
date: 2019-11-13
tags: ["PHP", "SQL Server", "Windows", "Apache", "Tutorial"]
description: Troubleshooting and installing Microsoft's Drivers for PHP for SQL Server (sqlsrv).
archived: true
---

If you’re getting errors in your PHP application when running `sqlsrv_` functions (like `sqlsrv_connect()` or `sqlsrv_query()`), it's likely because the drivers aren't configured or installed in your Apache environment.

Installing these drivers is straightforward if you have a guide, which is exactly what this post aims to provide.

<!--more-->

### Matching Your Environment

When installing extensions, you MUST ensure that all compilation parameters match your specific environment. Look out for:
- PHP version
- Architecture (x64 vs x86)
- Compiler (VC11, VC14, VC15)
- Thread Safety (TS vs NTS)

You can find all of this info by creating a `phpinfo.php` file:

```php
<?php 
phpinfo(); 
```

### Installation Steps

1. **Download the Drivers**: Search for the official Microsoft Drivers that match your PHP version.
2. **Locate your Extension Directory**: Check your `php.ini` for the `extension_dir` setting (e.g., `C:/php/ext`).
3. **Copy the DLLs**: Copy the relevant `.dll` files into that directory.
4. **Update php.ini**: Add the extension to your configuration file:

```ini
extension=php_sqlsrv_73_ts.dll
```

5. **Restart Apache**: This is a crucial step that many forget!

```bash
httpd.exe -k restart
```

If everything is correct, you should now see `sqlsrv` listed in your `phpinfo()` output.
