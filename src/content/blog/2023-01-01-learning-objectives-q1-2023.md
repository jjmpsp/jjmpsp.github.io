---
title: "Learning Objectives for Quarter 1 of 2023"
description: "My learning goals for Q1 2023 - going beyond the basics of the OpenAI API, how large language models work, and how to prompt them well."
date: "2023-01-01"
tags: ["Learning", "Goals", "OpenAI", "Python"]
---

Another quarter, another set of technologies to master. The tech world moves fast, and sticking to a learning plan is the only way to keep up.

<!--more-->

### Retrospective on Last Quarter

I spent a lot of time digging into **Machine Learning** last quarter. It was challenging, but I feel much more confident using it in production environments now.

### Focus for Q1 2023

For this quarter, my primary focus is shifting towards **AI & Automation**.

1. **Mastering OpenAI:** I want to go beyond the basics and understand the internals.
2. **Exploring Python:** I've heard great things about this tool and want to build a small side project with it.
3. **Reading:** I'm planning to finish "Designing Data-Intensive Applications" (again).

### Why AI, and why now?

ChatGPT was released at the end of November 2022, and it's pretty much all anyone in tech has talked about since. Don't get me wrong, there's a lot of hype. But under the hype there's a genuinely useful tool, and the [OpenAI API](https://platform.openai.com/docs) means developers can build it into their own applications. I'd rather understand it properly than just have opinions about it.

### This quarter: how the models actually work

"Understanding the internals" of something as big as GPT-3 is a stretch. But I want to understand enough to use it well:

- **Tokens.** Models don't read words, they read tokens (roughly ¾ of a word each). Prices and limits are counted in tokens.
- **Context windows.** A model can only "see" a limited number of tokens at once, including your prompt and its answer.
- **Temperature.** Low values give predictable, focused answers. High values give more varied, creative ones.
- **Prompting.** Clear instructions, examples of what you want ("few-shot" prompting), and asking for a specific output format make a huge difference.
- **Hallucinations.** The model predicts plausible text. Plausible isn't the same as true, so anything factual needs checking.

A call to the API from Python is only a few lines:

```python
import openai

openai.api_key = "sk-..."  # load this from an environment variable, never commit it!

response = openai.Completion.create(
    model="text-davinci-003",
    prompt="Explain what a reverse proxy is in one sentence.",
    max_tokens=60,
    temperature=0.2,
)

print(response.choices[0].text.strip())
```

### How I'm going to do it

- The OpenAI API documentation and its examples.
- Trying the same prompt with different settings and comparing the results.
- Keeping an eye on the usage page, as every token costs money.

### Practical Projects

I plan to build a small demo application using **GitHub Copilot** to cement this knowledge. Theory is good, but code is better.

What are you learning this quarter?
