title: MySQL to MS SQL Database Migration (without SSMA)
date: 2018-03-10
tags: ["Database", "Migration", "MySQL", "MSSQL", "PHP", "SQL Server"]
description: Methods for migrating a MySQL database to Microsoft SQL Server without using SSMA.
archived: true
---

This post describes methods you can use to migrate a MySQL database to MSSQL (Microsoft SQL) with the least amount of effort.

<!--more-->

If you're in a situation where you need to migrate a MySQL database to a MSSQL database, you might find that the standard tools aren't always a perfect fit, especially for older server versions.

If you're looking for the reverse of this process (MSSQL to MySQL), then you should probably be using SSMA (SQL Server Migration Assistant), as this is Microsoft's own tool for performing this operation. However, SSMA has its limitations.

SSMA does NOT support Database migrations to Microsoft Server 2008 or older versions in a straightforward way if you're coming from modern MySQL versions. Why? Because the tool was written when MSSQL Server 2008 was already reaching its end of life or was deprecated in the eyes of newer development cycles.

There are a few things you have to keep in mind with database backup and restore software:
1. **The progress indicators are pretty dire.** Some softwares do have progress reporting built-in, but unless you're running on a Unix-based system with access to utilities like `pv`, you won't have easy access to pipes for reporting total file size or throughput.
2. **Restores can fail for a number of reasons.** If you already have data inside a database then there's a possibility that you may be trying to reinsert data that violates a unique key constraint (e.g., an ID or a Username).

To add even more complexity to the situation, you then have to consider that there are different flavours of SQL syntax used across different installations. E.g., MySQL uses a version of Oracle SQL and Microsoft SQL uses T-SQL syntax.

This means the migration isn't a direct 1:1 mapping and you'll need to make some changes to the syntax before attempting to restore data to another database. Common issues include different ways of handling auto-increment fields, date formats, and string escaping.

### What does a migration actually involve?
Before completing a migration from one Database Engine to another (in this case MySQL to MSSQL), it's important to understand the process that should be carried out. You typically need to:
1. Export the schema (DDL) and the data (DML) separately.
2. Convert the schema syntax to T-SQL.
3. Import the schema into the target MSSQL server.
4. Convert and import the data, often using CSV files or BCP (Bulk Copy Program) for higher performance.

### Understanding why a database migration needs to be performed:
You may be wondering why someone would move from a flexible, open-source platform like MySQL to MSSQL. Often, it's driven by corporate policy, the need for deep integration with other Microsoft products (like Active Directory or SharePoint), or existing enterprise licensing that makes it the more "cost-effective" choice for that specific organisation.

Whatever the reason, hopefully these tips help you navigate the tricky waters of horizontal database migrations!


