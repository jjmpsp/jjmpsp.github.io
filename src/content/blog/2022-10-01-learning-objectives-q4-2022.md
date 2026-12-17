---
title: "Learning Objectives for Quarter 4 of 2022"
description: "My learning goals for Q4 2022 - keeping serverless apps observable and affordable, with logging, tracing, alarms and cost controls."
date: "2022-10-01"
tags: ["Learning", "Goals", "AWS", "Lambda"]
---

Another quarter, another set of technologies to master. The tech world moves fast, and sticking to a learning plan is the only way to keep up.

<!--more-->

### Retrospective on Last Quarter

Last quarter's plan was all about building a **serverless demo app**. This quarter, I want to learn how to look after one properly.

### Focus for Q4 2022

For this quarter, my primary focus is shifting towards **Cloud & Serverless**.

1. **Mastering AWS:** I want to go beyond the basics and understand the internals.
2. **Exploring Lambda:** I've heard great things about this tool and want to build a small side project with it.
3. **Reading:** I'm planning to finish "Designing Data-Intensive Applications" (again).

### This quarter: observability and cost

Serverless apps are made of lots of small moving parts, which makes them harder to see into. And "pay for what you use" is great, right up until something uses a lot more than you expected. So this quarter is about:

**Observability**

- **Structured logging.** Logging JSON rather than plain text makes CloudWatch Logs Insights far more useful, as you can search and filter by any field.
- **Tracing.** AWS X-Ray follows a request through API Gateway, Lambda and DynamoDB, so you can see where the time goes.
- **Alarms.** Get told about errors, throttling and slow responses before users notice.

```python
import json
import logging

logger = logging.getLogger()
logger.setLevel(logging.INFO)

def handler(event, context):
    logger.info(json.dumps({
        "message": "order received",
        "request_id": context.aws_request_id,
        "items": len(event.get("items", [])),
    }))
    ...
```

**Cost**

- **AWS Budgets** to alert me when spending goes over a set amount.
- **Right-sizing.** Lambda's price depends on the memory you give a function (and more memory also means more CPU), so the cheapest setting isn't always the smallest.
- **Log retention.** CloudWatch keeps logs forever by default, and you pay to store them. Setting a retention period is an easy win.
- **Watching out for loops.** A function that writes to the same S3 bucket that triggers it can run itself forever!

### How I'm going to do it

- Adding structured logs, tracing and alarms to my demo app.
- Reading the AWS Well-Architected Framework's cost optimisation and operational excellence sections.

### Practical Projects

I plan to build a small demo application using **Serverless** to cement this knowledge. Theory is good, but code is better.

What are you learning this quarter?
