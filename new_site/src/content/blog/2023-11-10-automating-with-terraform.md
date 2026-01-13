---
title: "Automating Infrastructure with Terraform: No More ClickOps"
description: "I got tired of manually configuring AWS consoles. Here is my experience getting started with Infrastructure as Code (IaC) using Terraform."
date: "2023-11-10"
# heroImage: "/static/img/blog/terraform-iac.jpg"
tags: ["DevOps", "Terraform", "AWS", "Automation"]
---

We've all been there: "ClickOps." You log into the AWS or Azure console, click "Launch Instance," select a bunch of options, forget exactly which security group you picked, and then six months later, you're too scared to touch it because you don't know how it was built.

I decided enough was enough. It was time to treat my infrastructure like my code. I decided to try out **Terraform** by HashiCorp.

### Why Terraform?

I looked at CloudFormation (too verbose/AWS specific) and Pulumi (cool, but I wanted a declarative configuration language), so Terraform's HCL (HashiCorp Configuration Language) seemed like the industry standard to beat.

### The Experiment

My goal was simple: Provision a VPC, a public subnet, and a single EC2 instance running a web server.

Writing the `main.tf` file felt a lot like programming. You define resources, variables, and outputs.

```hcl
resource "aws_instance" "web" {
  ami           = "ami-0c55b159cbfafe1f0"
  instance_type = "t2.micro"

  tags = {
    Name = "HelloWorld"
  }
}
```

The magic command is `terraform plan`. It shows you exactly what it's going to build *before* it builds it. It's like a dry-run for your credit card bill.

### Managing State

The concept of the *State File* (`terraform.tfstate`) is critical. I learned the hard way that you shouldn't commit this to Git if it contains secrets (even though you shouldn't put secrets in plain text anyway). Setting up remote state in an S3 bucket with DynamoDB for locking seems to be the best practice to prevent two people (or just me on two different laptops) from corrupting the infra.

### Final Thoughts

Moving to Infrastructure as Code (IaC) is liberating. I can now tear down my entire test environment to save money and spin it back up in minutes with a single command.

If you're still clicking around in the console manually, do yourself a favor and look at Terraform. Your future self will thank you.
