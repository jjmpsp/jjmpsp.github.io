title: How do tech giants scale to millions or billions of users?
date: 2018-03-10
tags: ["Scalability", "Architecture", "Infrastructure", "Cloud", "Reliability"]
description: A look at the foundations of scaling theory and how large-scale applications handle massive traffic.
archived: true
---

Has the thought of scaling ever crossed your mind? This post explains the foundations of scaling theory and the requirements for building scalable, reliable, and performant large-scale web applications and web services. 

<!--more-->

Keeping a service online is a 24-hour operation. If you work in an environment where you rely on I.T., then there's a chance that you've seen first-hand just how much people take technology for granted. If you work in I.T., then you'll definitely be more than aware of the pressure when systems go down.

Big companies and organisations such as Google, Microsoft, Amazon, Twitter, and Facebook all share one common problem: How to scale to millions, or even billions of users across the globe. This blog post will discuss some of the most common methods for scaling websites.

To understand scaling, we must understand the foundations of the internet and the technologies that power it. 

### The OSI Layer Model
Understanding all topics within the OSI (Open Systems Interconnection) layer takes a great amount of experience and expertise. But there's no need to know every tiny implementation detail of every layer to grasp scaling. You just need to understand how different layers communicate with each other, or more importantly, the data flow between different layers. 

When you scale, you are looking at every link in the chain:
1. Your source code efficiency.
2. Your web application runtime (e.g., PHP, Node.js).
3. Your web server (Nginx, Apache).
4. Your Operating System (OS) tuning.
5. Your Virtual or Physical Machine resources.
6. The underlying hardware (CPU, RAM, Disk I/O, Network) that powers all of the above. 

There are generally two core rules to follow when designing services for scale:
1. **Making applications stateless.**
2. **Avoiding single points of failure.**

### Stateless Applications
Making an application stateless is crucial as a first step to make an application scale. Keep in mind that a stateless app doesn't save user data locally on the server. Instead, it pushes state (like sessions or uploads) to a centralized database or shared storage. This allows any server in a cluster to handle any request.

### Avoiding Single Points of Failure (SPOF)
An example of a single point of failure is only having one application server available. What if that application server crashes? Your service goes down and at this point you've hit a single point of failure. You solve this by adding redundancy - having multiple servers behind a load balancer.

### Load Balancing
Another concept is load balancing. Load balancing is the process of distributing network traffic across multiple servers. This not only prevents any single server from becoming a bottleneck but also ensures that if one server fails, the traffic is automatically rerouted to the healthy ones.

### Infrastructure Foundations
Keep in mind that the internet is just a massive network of connected computers. The internet's Domain Name System (DNS) is just like a gigantic phone book system in its most simple form. It maps human-readable names to IP addresses.

Another foundation of the internet is HTTP. This deals with how requests are sent across the internet. When you type a URL, the DNS server has the simple task of fetching that particular resource's IP, and your browser then initiates an HTTP request to that server.

### Modern Scaling: Containers
So with those foundations, how do the giants do it today? They use **Container technologies** like Docker and orchestration tools like Kubernetes. Containers allow you to package an application with all its dependencies, making it easy to deploy hundreds or thousands of instances in seconds.

The thing about modern scaling is that you can't just throw hardware at the problem forever. You have to ensure your application is service-driven and completely resilient to errors. This involves heavily testing your application and all associated infrastructure.

### How do I test my application to ensure it's fault tolerant? 
Excellent question. There isn't a universal answer to this question as it depends on the setup of your service. However, practices like "Chaos Engineering" (intentionally breaking things to see how the system recovers) are becoming standard.

Remember: if your load balancer dies and you don't have a backup, then every other service will be affected regardless of how many app servers you have. Redundancy at every level is key.

Are there any other approaches that you feel are beneficial for scaling systems? If so, please feel free to let me know in the comments! 

Got any questions? Feel free to also drop a comment and I will try my best to explain further. 