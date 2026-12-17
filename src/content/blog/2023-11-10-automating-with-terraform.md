---
title: "Automating Infrastructure with Terraform: No More ClickOps"
description: "I got tired of manually configuring AWS consoles. Here is my experience getting started with Infrastructure as Code (IaC) using Terraform."
date: "2023-11-10"
# heroImage: "/static/img/blog/terraform-iac.jpg"
tags: ["DevOps", "Terraform", "AWS", "Automation"]
---

We've all been there: "ClickOps." You log into the AWS or Azure console, click "Launch Instance," select a bunch of options, forget exactly which security group you picked, and then six months later, you're too scared to touch it because you don't know how it was built.

I decided enough was enough. It was time to treat my infrastructure like my code. I decided to try out **Terraform** by HashiCorp.

<!--more-->

### Why Terraform?

I looked at CloudFormation (too verbose/AWS specific) and Pulumi (cool, but I wanted a declarative configuration language), so Terraform's HCL (HashiCorp Configuration Language) seemed like the industry standard to beat.

### The Experiment

My goal was simple: Provision a VPC, a public subnet, and a single EC2 instance running a web server.

Writing the `main.tf` file felt a lot like programming. You define resources, variables, and outputs. The smallest useful example is a single instance:

```hcl
resource "aws_instance" "web" {
  ami           = "ami-0c55b159cbfafe1f0"
  instance_type = "t2.micro"

  tags = {
    Name = "HelloWorld"
  }
}
```

Building out the full goal, with the network around it, looks more like this:

```hcl
terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = var.region
}

variable "region" {
  default = "eu-west-2"
}

resource "aws_vpc" "main" {
  cidr_block = "10.0.0.0/16"
}

resource "aws_subnet" "public" {
  vpc_id                  = aws_vpc.main.id
  cidr_block              = "10.0.1.0/24"
  map_public_ip_on_launch = true
}

resource "aws_internet_gateway" "gw" {
  vpc_id = aws_vpc.main.id
}

resource "aws_route_table" "public" {
  vpc_id = aws_vpc.main.id

  route {
    cidr_block = "0.0.0.0/0"
    gateway_id = aws_internet_gateway.gw.id
  }
}

resource "aws_route_table_association" "public" {
  subnet_id      = aws_subnet.public.id
  route_table_id = aws_route_table.public.id
}

resource "aws_security_group" "web" {
  vpc_id = aws_vpc.main.id

  ingress {
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

resource "aws_instance" "web" {
  ami                    = "ami-0c55b159cbfafe1f0" # look up a current AMI for your region
  instance_type          = "t2.micro"
  subnet_id              = aws_subnet.public.id
  vpc_security_group_ids = [aws_security_group.web.id]

  user_data = <<-EOF
    #!/bin/bash
    yum install -y httpd
    echo "Hello from Terraform" > /var/www/html/index.html
    systemctl enable --now httpd
  EOF

  tags = {
    Name = "HelloWorld"
  }
}

output "public_ip" {
  value = aws_instance.web.public_ip
}
```

Notice how resources refer to each other (`aws_vpc.main.id`). Terraform uses those references to work out the order to build things in, so you never have to tell it "create the VPC first".

The magic command is `terraform plan`. It shows you exactly what it's going to build *before* it builds it. It's like a dry-run for your credit card bill.

The whole workflow is four commands:

```bash
terraform init      # download the providers
terraform plan      # show what will change
terraform apply     # make it so
terraform destroy   # tear it all down again
```

### Managing State

The concept of the *State File* (`terraform.tfstate`) is critical. I learned the hard way that you shouldn't commit this to Git if it contains secrets (even though you shouldn't put secrets in plain text anyway). Setting up remote state in an S3 bucket with DynamoDB for locking seems to be the best practice to prevent two people (or just me on two different laptops) from corrupting the infra.

```hcl
terraform {
  backend "s3" {
    bucket         = "my-terraform-state"
    key            = "test-environment/terraform.tfstate"
    region         = "eu-west-2"
    dynamodb_table = "terraform-locks"
    encrypt        = true
  }
}
```

The state file is how Terraform knows what it has already built, so it can work out the difference between your code and reality. Lose it, and Terraform thinks nothing exists.

### A note on licensing

In August 2023, HashiCorp moved Terraform from an open source licence to the Business Source License (BSL). For most people using it to manage their own infrastructure, nothing changes. But it led to a community fork, **OpenTofu**, now looked after by the Linux Foundation, which is worth keeping an eye on.

### Final Thoughts

Moving to Infrastructure as Code (IaC) is liberating. I can now tear down my entire test environment to save money and spin it back up in minutes with a single command.

If you're still clicking around in the console manually, do yourself a favour and look at Terraform. Your future self will thank you.
