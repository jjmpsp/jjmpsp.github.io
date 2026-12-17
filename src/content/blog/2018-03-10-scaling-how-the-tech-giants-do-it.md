---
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

### Vertical vs Horizontal Scaling
Before we get into those two rules, it helps to know the two ways you can scale at all:

- **Vertical scaling (scaling up)** means giving one server more power: more CPU, more RAM, faster disks. It's simple, because your application doesn't have to change, but there's always a limit to how big one machine can get, and it's still just one machine.
- **Horizontal scaling (scaling out)** means adding more servers and sharing the work between them. There's no real ceiling, and losing one server isn't the end of the world. The catch is that your application has to be built to run on lots of machines at once.

The tech giants scale horizontally. You can't buy a single server big enough for a billion users! Both of the rules above are really about making horizontal scaling possible.

### Stateless Applications
Making an application stateless is crucial as a first step to make an application scale. Keep in mind that a stateless app doesn't save user data locally on the server. Instead, it pushes state (like sessions or uploads) to a centralised database or shared storage. This allows any server in a cluster to handle any request.

A classic example is PHP sessions. By default they're saved as files on the web server's disk, so if your next request lands on a different server, you're suddenly logged out. Moving them to a shared store such as Redis fixes that with a couple of lines in `php.ini`:

```ini
session.save_handler = redis
session.save_path = "tcp://10.0.0.5:6379"
```

The same goes for file uploads: put them in shared storage (such as Amazon S3) rather than on one server's disk.

### Avoiding Single Points of Failure (SPOF)
An example of a single point of failure is only having one application server available. What if that application server crashes? Your service goes down and at this point you've hit a single point of failure. You solve this by adding redundancy - having multiple servers behind a load balancer.

### Load Balancing
Another concept is load balancing. Load balancing is the process of distributing network traffic across multiple servers. This not only prevents any single server from becoming a bottleneck but also ensures that if one server fails, the traffic is automatically rerouted to the healthy ones.

### Caching
The fastest request is the one you never have to process. Big sites cache at every level they can:

- **In the browser**, using HTTP cache headers so returning visitors don't download the same files twice.
- **At the edge**, using a CDN (Content Delivery Network) that keeps copies of your images, CSS and JavaScript on servers close to your users all around the world.
- **In the application**, using an in-memory store like Redis or Memcached for the results of expensive database queries.

A good cache can take a huge amount of load off your servers for very little effort.

### Scaling the Database
Web servers are relatively easy to scale because (once they're stateless) they're all identical. Databases are much harder, because the data has to live somewhere. The usual steps are:

1. **Read replicas.** Most sites read far more than they write. Copies of the database handle the reads, and the main database handles the writes.
2. **Caching** (see above), so many reads never reach the database at all.
3. **Sharding.** Splitting the data itself across several databases, for example by user ID. This is powerful, but it adds a lot of complexity, so it's usually the last resort.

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