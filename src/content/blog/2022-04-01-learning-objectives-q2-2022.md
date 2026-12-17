---
title: "Learning Objectives for Quarter 2 of 2022"
description: "My learning goals for Q2 2022 - getting hands-on with AWS Lambda, how functions are triggered, and the trade-offs of serverless."
date: "2022-04-01"
tags: ["Learning", "Goals", "AWS", "Lambda"]
---

Another quarter, another set of technologies to master. The tech world moves fast, and sticking to a learning plan is the only way to keep up.

<!--more-->

### Retrospective on Last Quarter

Last quarter's plan was all about the **AWS fundamentals**: IAM, networking, storage and billing. This quarter, I'm moving on to the serverless side.

### Focus for Q2 2022

For this quarter, my primary focus is shifting towards **Cloud & Serverless**.

1. **Mastering AWS:** I want to go beyond the basics and understand the internals.
2. **Exploring Lambda:** I've heard great things about this tool and want to build a small side project with it.
3. **Reading:** I'm planning to finish "Designing Data-Intensive Applications" (again).

### This quarter: AWS Lambda

Lambda runs your code in response to events, and you only pay for the time it's actually running. No servers to patch, no capacity to plan. I've already [experimented with serverless functions](/blog/2022-02-10-serverless-functions-experiment.html), and this quarter I want to go deeper.

The basics are refreshingly simple. A Lambda function is just a handler:

```python
import json

def handler(event, context):
    name = event.get("queryStringParameters", {}).get("name", "world")
    return {
        "statusCode": 200,
        "headers": {"Content-Type": "application/json"},
        "body": json.dumps({"message": f"Hello {name}!"}),
    }
```

The interesting part is everything that can *trigger* it:

- **API Gateway:** turn a function into an HTTP API.
- **S3:** run code when a file is uploaded (resize an image, process a CSV).
- **SQS and SNS:** process messages from a queue.
- **EventBridge:** run on a schedule, like a cron job without a server.

### The trade-offs I want to understand

- **Cold starts.** If a function hasn't run for a while, the first request has to wait for a new environment to start.
- **Time limits.** A function can run for a maximum of 15 minutes, so it's not for long-running jobs.
- **State.** Functions don't keep anything between runs, so state has to live somewhere else (like DynamoDB or S3).
- **Testing and debugging** something that only really runs in the cloud.

### How I'm going to do it

- The AWS Lambda developer guide.
- Building one small function for each type of trigger above.
- Watching the CloudWatch logs and metrics for each one.

### Practical Projects

I plan to build a small demo application using **Serverless** to cement this knowledge. Theory is good, but code is better.

What are you learning this quarter?
