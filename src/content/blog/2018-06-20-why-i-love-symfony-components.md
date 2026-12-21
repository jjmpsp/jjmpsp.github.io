---
title: "Why I Love Symfony Components (Without the Framework)"
description: "You don't need the whole kitchen sink. Just use the parts you need."
date: "2018-06-20"
tags: ["PHP", "Symfony", "Composer", "Architecture", "Web Development"]
---

I'm working on a small CLI tool for a client. They didn't want a full Laravel or Symfony installation. It needed to be lightweight.

In the past, I would have written my own router, my own console argument parser, and my own HTTP client. It would have been buggy and unmaintained.

<!--more-->

## The Component Era

Thanks to **Composer** and standard **PSR** interfaces, I just pulled in:

- `symfony/console`: For handling command line arguments and colours.
- `symfony/process`: For executing shell commands safely.
- `guzzlehttp/guzzle`: For making API requests.

```bash
composer require symfony/console symfony/process guzzlehttp/guzzle
```

My `composer.json` is small, but I have enterprise-grade tools powering my simple script.

## What that looks like in practice

Here's a cut-down version of a command. Arguments, options, help text, and coloured output, all handled for me:

```php
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputArgument;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Input\InputOption;
use Symfony\Component\Console\Output\OutputInterface;

class SyncCommand extends Command
{
    protected function configure()
    {
        $this->setName('sync')
            ->setDescription('Sync records from the client API')
            ->addArgument('since', InputArgument::OPTIONAL, 'Only sync records changed since this date')
            ->addOption('dry-run', null, InputOption::VALUE_NONE, 'Show what would change without saving');
    }

    protected function execute(InputInterface $input, OutputInterface $output)
    {
        $output->writeln('<info>Starting sync...</info>');

        if ($input->getOption('dry-run')) {
            $output->writeln('<comment>Dry run: nothing will be saved.</comment>');
        }

        // ... do the work
    }
}
```

And the entry point is just a few lines:

```php
#!/usr/bin/env php
<?php
require __DIR__ . '/vendor/autoload.php';

use Symfony\Component\Console\Application;

$app = new Application('Client Sync Tool', '1.0.0');
$app->add(new SyncCommand());
$app->run();
```

Run it with no arguments and you get a nicely formatted list of commands. Add `--help` to any command and its documentation is generated for you. I didn't write any of that!

The Process component is just as handy. Instead of stringing together `exec()` calls and hoping for the best:

```php
use Symfony\Component\Process\Process;

$process = new Process(['mysqldump', '--single-transaction', 'client_db']);
$process->mustRun();

file_put_contents('backup.sql', $process->getOutput());
```

Passing the command as an array means each argument is escaped properly, and `mustRun()` throws an exception if the command fails instead of carrying on silently.

## Why this matters

- **Less code to maintain.** The hard parts (argument parsing, escaping, HTTP edge cases) are handled by libraries that thousands of projects already use and test.
- **Pick and choose.** Every component works on its own. Need a YAML parser? `symfony/yaml`. Need to watch files? There's a package for that. No need to swallow a whole framework.
- **Skills carry over.** Laravel itself is built on a lot of these Symfony components, so anything you learn here is useful there too.

This is the maturation of PHP. We aren't locked into "monolithic" frameworks anymore. We are composing applications from robust, decoupled libraries. It's a great time to be a PHP developer.
