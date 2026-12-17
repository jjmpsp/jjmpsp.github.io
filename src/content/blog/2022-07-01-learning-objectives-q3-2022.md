---
title: "Learning Objectives for Quarter 3 of 2022"
description: "My learning goals for Q3 2022 - building a demo app with the Serverless Framework, API Gateway and DynamoDB, all defined as code."
date: "2022-07-01"
tags: ["Learning", "Goals", "AWS", "Lambda"]
---

Another quarter, another set of technologies to master. The tech world moves fast, and sticking to a learning plan is the only way to keep up.

<!--more-->

### Retrospective on Last Quarter

Last quarter's plan was all about getting hands-on with **AWS Lambda** and its triggers. This quarter, it's time to build something with it.

### Focus for Q3 2022

For this quarter, my primary focus is shifting towards **Cloud & Serverless**.

1. **Mastering AWS:** I want to go beyond the basics and understand the internals.
2. **Exploring Lambda:** I've heard great things about this tool and want to build a small side project with it.
3. **Reading:** I'm planning to finish "Designing Data-Intensive Applications" (again).

### This quarter: the demo app, with the Serverless Framework

Wiring Lambda, API Gateway, permissions and a database together by hand is fiddly. The [Serverless Framework](https://www.serverless.com/framework/docs) lets you describe the whole thing in one file and deploy it with one command:

```yaml
# serverless.yml
service: demo-api

provider:
  name: aws
  runtime: python3.9
  region: eu-west-2

functions:
  hello:
    handler: handler.handler
    events:
      - httpApi:
          path: /hello
          method: get
```

Then:

```bash
serverless deploy
```

And you've got a live HTTP endpoint. How cool is this?

For the demo app, I want to build a small API that stores and returns data:

1. **API Gateway** for the HTTP endpoints.
2. **Lambda functions** for the logic (one per endpoint).
3. **DynamoDB** to store the data. It's a serverless database too, so the whole app scales to zero when nobody's using it.
4. **IAM roles** that give each function only the access it needs.

### Serverless Framework or Terraform?

I'm also curious how this compares with doing the same thing in Terraform, which I already know. The Serverless Framework is focused on functions and makes them very quick to deploy. Terraform is more general and better for the rest of the infrastructure. I suspect the answer will be "both, for different jobs".

### How I'm going to do it

- The Serverless Framework docs and examples.
- Keeping everything in code, so the whole app can be removed with `serverless remove`.

### Practical Projects

I plan to build a small demo application using **Serverless** to cement this knowledge. Theory is good, but code is better.

What are you learning this quarter?
