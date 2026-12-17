---
title: "Learning Objectives for Quarter 1 of 2022"
description: "My learning goals for Q1 2022 - going beyond the basics of AWS, the core services worth understanding first, and why serverless is next."
date: "2022-01-01"
tags: ["Learning", "Goals", "AWS", "Lambda"]
---

Another quarter, another set of technologies to master. The tech world moves fast, and sticking to a learning plan is the only way to keep up.

<!--more-->

### Retrospective on Last Quarter

I spent a lot of time digging into **Terraform** last quarter. It was challenging, but I feel much more confident using it in production environments now.

### Focus for Q1 2022

For this quarter, my primary focus is shifting towards **Cloud & Serverless**.

1. **Mastering AWS:** I want to go beyond the basics and understand the internals.
2. **Exploring Lambda:** I've heard great things about this tool and want to build a small side project with it.
3. **Reading:** I'm planning to finish "Designing Data-Intensive Applications" (again).

### Why AWS, and why serverless?

I've spent a lot of time in Azure over the years (I even added [Learn Azure in a Month of Lunches](/blog/2019-08-22-new-book-learn-azure-in-a-month-of-lunches.html) to my reading list). But AWS is still the biggest cloud provider, and the ideas carry over between clouds. Terraform also works across all of them, so last quarter's practice won't go to waste.

Serverless is the bit I'm most curious about: writing small functions, and letting the cloud provider worry about servers, scaling and patching.

### This quarter: AWS fundamentals

Before touching Lambda, I want a solid understanding of the core services that everything else is built on:

- **IAM (Identity and Access Management):** users, roles and policies. Pretty much every AWS problem I've seen eventually comes back to permissions.
- **VPC:** networking, subnets and security groups.
- **S3:** object storage, used by almost everything.
- **EC2:** virtual machines, the "traditional" way of running things.
- **CloudWatch:** logs, metrics and alarms.
- **Billing and budgets:** knowing what things cost *before* they cost it.

The principle of least privilege is the big one with IAM: give each user or service only the permissions it needs. A policy that only allows reading from one bucket looks like this:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["s3:GetObject"],
      "Resource": "arn:aws:s3:::my-demo-bucket/*"
    }
  ]
}
```

### How I'm going to do it

- AWS's free training, working towards the **AWS Certified Cloud Practitioner** exam.
- The AWS Free Tier for hands-on practice, with a **billing alarm** set up on day one.
- Building everything with Terraform rather than clicking around the console, so I can tear it all down again.

### Practical Projects

I plan to build a small demo application using **Serverless** to cement this knowledge. Theory is good, but code is better.

What are you learning this quarter?
