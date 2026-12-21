---
title: Cloud Native London 2019 Review
date: 2019-09-29
tags: ["Cloud Native", "London", "DevOps", "Kubernetes"]
description: My round-up of the three days of talks and keynotes at Cloud Native London 2019, from vendor lock-in to a world record for computing pi.
archived: true
---

<img src="/static/img/posts/cloud-native-london/london-to-cardiff.PNG" class="img-fluid" alt="The coach journey from London back to Cardiff">

## On the bus back home to Cardiff after a few busy days at Cloud Native London!

If you haven't spotted my previous blog post already: [(Cloud Native London Preparations)](/blog/2019-09-22-cloud-native-london-preparation.html), then be sure to read it now as this post is a follow-up to that post.

Last week I took a visit to London to attend a tech conference called [Cloud Native London 2019](https://skillsmatter.com/conferences/11723-cloudnative-london-2019) to learn more about the state of Cloud Native Development, including the tools that are being developed by the community and how different organisations are implementing such tools into their workflows.

<!--more-->

As you can see from the below image, I've got an absurd amount of notes which I noted down during my time watching tracks and keynotes from speakers.

<img src="/static/img/posts/cloud-native-london/notes.jpg" class="img-fluid" alt="A notebook full of handwritten conference notes">

In this post I've started to summarise these notes as part of a joint effort to digitise them and to share knowledge with others. Below is every talk I went to, with a little bit of background on what each topic is about if you want to dig into it yourself.

All of the keynotes were recorded and are watchable on the [SkillsMatter website](https://skillsmatter.com/skillscasts/) for as long as the site exists. I would embed each recording here but it appears these videos are hidden behind a login so I won't share them just in case this is against the SkillsMatter terms of use.

I've included the Twitter handles of each speaker where I could find them, because y'know, all good speakers use Twitter - Maybe I need to get back into using Twitter? If not, I've included the personal website of the speaker.

## Getting there

As I was in work on Tuesday, I arrived in London at 7pm on Tuesday evening, caught up on some emails, and then went to bed. My accommodation was only a 15 minute Tube journey from CodeNode London, where the conference was held.

## Day 1 of Cloud Native London

**Keynote: It's a Trap! Vendor Lock-in and the Cloud**, [Sam Newman](https://samnewman.io/index.html)
*Background:* "vendor lock-in" is when you depend so heavily on one provider's services that moving away becomes too expensive or difficult. It's one of the biggest worries organisations have when they move to the cloud.

**Serverless Journey with Lessons Learned**, [Ebru Cucen](https://twitter.com/ebrucucen)
*Background:* "serverless" means running code (such as AWS Lambda or Azure Functions) without managing any servers yourself. You only pay for the time your code is actually running.

**It's Not Too Late To Learn About Kubernetes**, [César Tron-Lozai](https://itnext.io/@cesar.tronlozai)
*Background:* if you want a primer, I wrote about [the core concepts of Kubernetes](/blog/2018-10-10-understanding-the-core-concepts-of-kubernetes.html) last year.

**Finding a Needle in a Call Stack - Intro to Distributed Tracing**, [Josh Michielsen](https://mickey.dev/)
*Background:* when one request passes through lots of microservices, distributed tracing follows it through every service so you can see where the time went (or where it broke).

**Advanced Techniques for Building Container Images**, [Adrian Mouat](https://twitter.com/adrianmouat)

**Before and After Kubernetes - Was It Worth It and Why? A joint case study**, [Alexis Richardson](https://twitter.com/monadic)

**Building a Cloud Platform at Nationwide Building Society**, [Aubrey Stearn](https://twitter.com/auberryberry)
(A change from my original plan, which was Top Secret Cloud-Native Security Lessons.)

**Lightning Talk: How to Explain Docker to Your Grandma**, [Francesco Renzi](https://twitter.com/rentziass)

**Keynote: Preparing for the Quantum Revolution**, [John Azariah](https://twitter.com/johnazariah)

## Day 2 of Cloud Native London

**Keynote: Learning To Be Successful at "Being Wrong"™ In The Cloud**, [Russ Miles](http://www.russmiles.com/)
*Background:* Russ Miles is known for his work on chaos engineering: deliberately breaking things in a controlled way to find out how your system copes before a real failure does it for you.

**Introduction to service mesh with Istio and Kiali**, Alissa Bonas
(A change from the original session.)
*Background:* a service mesh (such as Istio) handles the communication between microservices (routing, retries, encryption and monitoring) so each service doesn't have to. Kiali is a tool for visualising the mesh.

**Using Kubeflow Pipelines for building machine learning pipelines**, [Yufeng Guo](https://twitter.com/yufengg)
*Background:* Kubeflow is a toolkit for running machine learning workflows on Kubernetes.

**Istio service mesh vs AWS App Mesh: how about both?**, Christian Posta

**Keynote: Is DevOps Still Relevant In A Cloud Native World? (Enterprise Edition)**, Jez Humble
*Background:* Jez Humble co-wrote the books *Continuous Delivery* and *Accelerate*, so he's a pretty good person to ask!

**Cloud-Native Microservices with RSocket**, Arsalan Farooq
(Another change of plan.)

**Lightning Talk: Serverless: Patterns, Limitations and Pitfalls**, James Peet

**Lightning Talk: Discovery, Consul and Inversion of Control for the infrastructure**, Pierre Souchay

**Keynote: Cultivating Production Excellence**, Liz Fong-Jones

## Day 3 of Cloud Native London

**How We Broke the World Record for Computing Digits of Pi (31.4 trillion!)**, [Emma Haruka Iwao](https://twitter.com/Yuryu)
*Background:* the record was set on Google Cloud and announced on Pi Day (14 March) 2019.

**Busier than Barclaycard on Black Friday**, Stew Norriss

**How to Break Builds and Influence People - Ordnance Survey's Ongoing Cloud Native Journey**, [Phil Peters](https://twitter.com/_PhilPeters) and [Andy Bridle](https://skillsmatter.com/legacy_profile/andy-bridle)

**Serverless 2.0: Get Started With The PLONK Stack**, [Alex Ellis](https://twitter.com/alexellisuk)
*Background:* PLONK stands for Prometheus, Linux/Linkerd, OpenFaaS, NATS and Kubernetes, a stack for running your own serverless functions.

**Keynote: Introducing Ecstasy: A Cloud Native, General Purpose Programming Language**, [Gene Gleyzer](https://twitter.com/gene_gleyzer) and [Cameron Purdy](https://twitter.com/cpurdy)

**Cloud Native Patterns**, [Jamie Dobson](https://twitter.com/JamieDobson)

**Keynote: Quality for 'Cloud Natives': What Changes When Your Systems Are Complex And Distributed?**, [Sarah Wells](https://twitter.com/sarahjwells)

## Final thoughts

Three days, over twenty talks, and a notebook that's going to take me a while to type up. If any of the talks above sound interesting, the recordings on SkillsMatter are well worth a look.

Were you at Cloud Native London this year? Which talk was your favourite?
