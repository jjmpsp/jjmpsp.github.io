---
title: "Learning Objectives for Quarter 4 of 2023"
description: "My learning goals for Q4 2023 - using AI responsibly at work, keeping data safe, checking outputs, and how retrieval (RAG) works."
date: "2023-10-01"
tags: ["Learning", "Goals", "OpenAI", "Python"]
---

Another quarter, another set of technologies to master. The tech world moves fast, and sticking to a learning plan is the only way to keep up.

<!--more-->

### Retrospective on Last Quarter

Last quarter's plan was all about building a demo app with **GitHub Copilot**. This quarter, I want to think about using AI *safely* in a real organisation.

### Focus for Q4 2023

For this quarter, my primary focus is shifting towards **AI & Automation**.

1. **Mastering OpenAI:** I want to go beyond the basics and understand the internals.
2. **Exploring Python:** I've heard great things about this tool and want to build a small side project with it.
3. **Reading:** I'm planning to finish "Designing Data-Intensive Applications" (again).

### This quarter: using AI responsibly

It's one thing to use AI tools on a side project. It's another to use them at work, with real data and real people relying on the results. The areas I want to understand:

- **Data protection.** What happens to the data you send to an AI service? Is it stored, and is it used for training? Personal or confidential data needs to be treated with the same care as anywhere else, and GDPR still applies.
- **Checking the output.** AI can be confidently wrong. Anything important needs a human to check it, and people need to know when they're reading AI-generated content.
- **Security.** "Prompt injection" (where text in a document or web page tries to give the AI new instructions) is a new kind of attack that developers need to design for.
- **Policy.** Organisations need clear guidance on which tools are approved and what they can be used for.

### Retrieval-augmented generation (RAG)

One technique I want to understand properly is **RAG**. Instead of relying on what a model learned during training, you search your own documents for relevant information first, and include it in the prompt:

1. Split your documents into chunks.
2. Turn each chunk into an **embedding** (a list of numbers that represents its meaning).
3. When a question comes in, find the chunks with the most similar embeddings.
4. Send the question *and* those chunks to the model, and ask it to answer using only them.

It means answers can be based on your organisation's own up-to-date information, and the model can point to where the answer came from.

### How I'm going to do it

- Reading the UK Information Commissioner's Office (ICO) guidance on AI and data protection.
- Building a small RAG demo over some of my own blog posts.

### Practical Projects

I plan to build a small demo application using **GitHub Copilot** to cement this knowledge. Theory is good, but code is better.

What are you learning this quarter?
