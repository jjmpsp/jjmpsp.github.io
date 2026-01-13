title: Organising backups in a monthly folder structure with Powershell
date: 2019-03-03
tags: ["PowerShell", "Automation", "Backups", "Windows"]
description: A useful PowerShell script to automatically sort files into year/month directories.
archived: true
---

Today I want to share a super handy Powershell snippet for creating monthly archives

<!--more-->

{% highlight powershell %}
$LogArchiveDirectory = "C:\logs\unorganised"

get-childitem | % {

    $file = $_.FullName
    $date = Get-Date ($_.LastWriteTime)
    $month = $date.month
    $year = $date.year

    new-item -type Directory -path "$LogArchiveDirectory\$year\$month" -Force
    move-item $file "$LogArchiveDirectory\$year\$month"
}
{% endhighlight %}

