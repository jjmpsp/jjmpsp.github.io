---
title: MySQL to MS SQL Database Migration (without SSMA)
date: 2018-03-10
tags: ["Database", "Migration", "MySQL", "MSSQL", "PHP", "SQL Server"]
description: How to migrate a MySQL database to Microsoft SQL Server by hand when SSMA isn't an option, including the syntax differences that trip you up.
archived: true
---

This post describes methods you can use to migrate a MySQL database to MSSQL (Microsoft SQL) with the least amount of effort.

<!--more-->

If you're in a situation where you need to migrate a MySQL database to a MSSQL database, you might find that the standard tools aren't always a perfect fit, especially for older server versions.

### Why not just use SSMA?

Microsoft's own tool for this job is SSMA (SQL Server Migration Assistant), and if it works for your setup, you should probably use it. However, SSMA has its limitations.

SSMA does NOT support database migrations to Microsoft SQL Server 2008 or older versions in a straightforward way if you're coming from modern MySQL versions. Why? Because by the time the newer versions of the tool came out, SQL Server 2008 was already reaching its end of life in the eyes of newer development cycles.

So if you're stuck with an older target server, you're doing it by hand.

### Things to keep in mind

There are a few things you have to keep in mind with database backup and restore software:

1. **The progress indicators are pretty dire.** Some software does have progress reporting built-in, but unless you're running on a Unix-based system with access to utilities like `pv`, you won't have easy access to pipes for reporting total file size or throughput.
2. **Restores can fail for a number of reasons.** If you already have data inside a database then there's a possibility that you may be trying to reinsert data that violates a unique key constraint (e.g., an ID or a Username).

To add even more complexity to the situation, you then have to consider that there are different flavours of SQL syntax used across different database engines. MySQL has its own dialect, and Microsoft SQL uses T-SQL syntax.

This means the migration isn't a direct 1:1 mapping and you'll need to make some changes to the syntax before attempting to restore data to another database.

### The syntax differences that will catch you out

Here are the ones I'd check for first:

| MySQL | MS SQL (T-SQL) |
|---|---|
| `` `backticks` `` around names | `[square brackets]` |
| `INT AUTO_INCREMENT` | `INT IDENTITY(1,1)` |
| `TINYINT(1)` used as a boolean | `BIT` |
| `TEXT` / `LONGTEXT` | `NVARCHAR(MAX)` |
| `DATETIME` | `DATETIME2` (SQL Server 2008+) |
| `ENUM('a','b')` | `NVARCHAR` plus a `CHECK` constraint |
| `LIMIT 10` | `SELECT TOP 10` |
| `NOW()` | `GETDATE()` |
| `IFNULL(a, b)` | `ISNULL(a, b)` |
| `CONCAT(a, b)` | `a + b` (`CONCAT` only arrived in SQL Server 2012) |

And a couple that aren't syntax, but bite just as hard:

- **Character sets.** If your MySQL tables are `utf8`/`utf8mb4`, use `NVARCHAR` columns in SQL Server, or you'll lose anything that isn't plain English.
- **"Zero" dates.** MySQL will happily store `0000-00-00`. SQL Server won't. Convert them to `NULL` before you export.

### What does a migration actually involve?

Before completing a migration from one Database Engine to another (in this case MySQL to MSSQL), it's important to understand the process that should be carried out. You typically need to:

1. Export the schema (DDL) and the data (DML) separately.
2. Convert the schema syntax to T-SQL.
3. Import the schema into the target MSSQL server.
4. Convert and import the data, often using CSV files or BCP (Bulk Copy Program) for higher performance.

#### 1. Export the schema and the data

Grab the table structure on its own first:

```bash
mysqldump -u root -p --no-data mydatabase > schema.sql
```

Then export each table's data as a CSV file:

```sql
SELECT * FROM users
INTO OUTFILE '/tmp/users.csv'
FIELDS TERMINATED BY ',' ENCLOSED BY '"'
LINES TERMINATED BY '\n';
```

#### 2. Convert the schema

Go through `schema.sql` and apply the changes from the table above. For a handful of tables, doing it by hand in a text editor is honestly the quickest way. For lots of tables, a few find-and-replace rules will get you most of the way there.

#### 3. Create the tables in SQL Server

Run your converted script in SQL Server Management Studio, or with `sqlcmd`:

```bash
sqlcmd -S myserver -d mydatabase -i schema-tsql.sql
```

#### 4. Import the data

`bcp` is the fastest way to bulk load a CSV file:

```bash
bcp mydatabase.dbo.users in users.csv -S myserver -T -c -t,
```

If you want to keep your existing ID values (and you almost always do, because other tables point at them), switch on `IDENTITY_INSERT` while loading:

```sql
SET IDENTITY_INSERT dbo.users ON;
-- insert your rows here
SET IDENTITY_INSERT dbo.users OFF;
```

Load the tables that other tables depend on first (users before orders, for example), or switch off your foreign key checks until everything is in.

#### 5. Check it worked

Don't skip this bit! At the very least, compare the row counts of every table on both sides:

```sql
SELECT COUNT(*) FROM users;
```

Then spot-check a few records with awkward data in them: accented characters, long text and dates.

### Understanding why a database migration needs to be performed

You may be wondering why someone would move from a flexible, open-source platform like MySQL to MSSQL. Often, it's driven by corporate policy, the need for deep integration with other Microsoft products (like Active Directory or SharePoint), or existing enterprise licensing that makes it the more "cost-effective" choice for that specific organisation.

Whatever the reason, hopefully these tips help you navigate the tricky waters of horizontal database migrations!
