---
title: "Choosing a Reverse Proxy: Nginx vs Traefik vs HAProxy in 2020"
description: "Comparing reverse proxy solutions for developer parity, cost efficiency, and lightweight deployment. Why I chose Traefik for my infrastructure."
date: "2020-08-15"
tags: ["DevOps", "Nginx", "Traefik", "Docker", "Infrastructure"]
---

I recently had to choose a reverse proxy solution for our development and production infrastructure. The requirements were simple but critical:

1. **Developer parity**: Dev and prod should work the same way
2. **Cheap to run**: Minimal resource overhead
3. **Lightweight**: Fast startup, low memory footprint

Here's what I learned comparing the main contenders in 2020.

<!--more-->

## What's a reverse proxy, anyway?

A reverse proxy sits in front of your applications and receives every request first. It then decides which backend should handle it (based on the domain name or the path), passes the request on, and sends the response back. Along the way it can handle HTTPS, spread load across several copies of an app, cache responses, and add security headers. Your apps only ever have to speak plain HTTP to the proxy.

## The Contenders

### 1. **Nginx**
The battle-tested workhorse. Been around forever, powers half the internet.

### 2. **Traefik**
The new kid on the block. Built for containers and microservices.

### 3. **HAProxy**
The high-performance specialist. Used by some of the biggest sites on the web.

Let me break down each one.

---

## Nginx: The Reliable Classic

### ✅ **Pros**

**Performance**: Nginx is *fast*. It handles thousands of concurrent connections with minimal resources. Memory footprint is tiny (usually under 10MB).

**Battle-tested**: It's been around since 2004. Every edge case has been discovered and fixed. The documentation is extensive.

**Flexibility**: You can use it as a reverse proxy, load balancer, web server, or all three. It does everything.

**Cheap to run**: Extremely lightweight. You can run it on a $5/month VPS without breaking a sweat.

### ❌ **Cons**

**Configuration is painful**: Nginx config files are notoriously finicky. One misplaced semicolon and nothing works. No helpful error messages either.

**Static configuration**: Every time you add a new service, you have to:
1. Edit the config file
2. Test the config (`nginx -t`)
3. Reload Nginx (`nginx -s reload`)

This is fine for static setups, but a pain for dynamic environments. Here's what a single site looks like:

```nginx
server {
    listen 80;
    server_name myapp.example.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Not bad on its own. Now multiply it by every service, every environment, plus the HTTPS blocks.

**No automatic service discovery**: If you're running Docker containers, Nginx doesn't know when new services spin up. You need external tools (like `docker-gen`) to generate configs dynamically.

### **Developer Parity?**

Developers need to run Nginx locally with the same config as production. This means:
- Maintaining separate config files for dev/prod
- Or using environment variables and templating (more complexity)

It works, but it's not seamless.

---

## Traefik: Built for the Container Era

### ✅ **Pros**

**Automatic service discovery**: This is Traefik's killer feature. It watches your Docker daemon (or Kubernetes, or Consul, etc.) and automatically configures routes when containers start.

Add a few labels to your `docker-compose.yml`:

```yaml
labels:
  - "traefik.enable=true"
  - "traefik.http.routers.myapp.rule=Host(`myapp.local`)"
```

Boom. Traefik automatically routes traffic. No config reloads, no manual edits.

**Developer parity**: This is where Traefik shines. The same `docker-compose.yml` works in dev and prod. Developers don't need to think about reverse proxy config. It just works.

**Let's Encrypt built-in**: Traefik can automatically request and renew SSL certificates. Set it and forget it.

Here's a minimal Traefik v2 setup in Docker Compose, with the dashboard and automatic certificates:

```yaml
version: "3.8"
services:
  traefik:
    image: traefik:v2.2
    command:
      - "--providers.docker=true"
      - "--providers.docker.exposedbydefault=false"
      - "--entrypoints.web.address=:80"
      - "--entrypoints.websecure.address=:443"
      - "--certificatesresolvers.le.acme.email=you@example.com"
      - "--certificatesresolvers.le.acme.storage=/letsencrypt/acme.json"
      - "--certificatesresolvers.le.acme.httpchallenge.entrypoint=web"
      - "--api.dashboard=true"
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock:ro
      - ./letsencrypt:/letsencrypt

  myapp:
    image: my-app:latest
    labels:
      - "traefik.enable=true"
      - "traefik.http.routers.myapp.rule=Host(`myapp.example.com`)"
      - "traefik.http.routers.myapp.entrypoints=websecure"
      - "traefik.http.routers.myapp.tls.certresolver=le"
```

One thing to be careful of: giving any container access to the Docker socket is effectively giving it root on the host. Mount it read-only (as above), and keep Traefik itself up to date.

**Modern dashboard**: Traefik has a web UI showing all your routes, backends, and health checks. Super useful for debugging.

### ❌ **Cons**

**Higher resource usage**: Traefik uses more memory than Nginx (around 50-100MB vs 10MB). Not a dealbreaker, but noticeable.

**Slower performance**: Traefik is fast, but Nginx is faster. For most use cases, you won't notice. But if you're serving millions of requests, it matters.

**Younger ecosystem**: Traefik is newer (first release in 2015). The community is smaller, and you'll find fewer Stack Overflow answers.

**Learning curve**: The label-based config is powerful but takes time to learn. The documentation is good, but not as extensive as Nginx.

### **Developer Parity?**

Excellent. Same Docker Compose file, same labels, same behaviour. This was a huge win for us.

---

## HAProxy: The Performance King

### ✅ **Pros**

**Blazing fast**: HAProxy is the fastest of the three. It's designed for high-traffic, low-latency scenarios.

**Advanced load balancing**: HAProxy has the most sophisticated load balancing algorithms. Weighted round-robin, least connections, source IP hashing, you name it.

**Health checks**: Built-in health checking with automatic failover. If a backend goes down, HAProxy stops sending traffic to it.

**Lightweight**: Similar memory footprint to Nginx (10-20MB).

### ❌ **Cons**

**Configuration complexity**: HAProxy config is even more arcane than Nginx. It's powerful, but not beginner-friendly.

**No automatic service discovery**: Like Nginx, HAProxy needs manual config updates for new services.

**Not a web server**: HAProxy is *only* a reverse proxy and load balancer. You can't serve static files with it (unlike Nginx).

**Overkill for small projects**: HAProxy's advanced features are great for large-scale deployments, but unnecessary for small teams.

### **Developer Parity?**

Similar to Nginx. You need to maintain separate configs or use templating. Doable, but not ideal.

---

## The Comparison Table

| Feature | Nginx | Traefik | HAProxy |
|---------|-------|---------|---------|
| **Performance** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| **Memory Usage** | ~10MB | ~50-100MB | ~10-20MB |
| **Auto Discovery** | ❌ | ✅ | ❌ |
| **Developer Parity** | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ |
| **Ease of Config** | ⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐ |
| **SSL Automation** | ❌ (needs Certbot) | ✅ | ❌ |
| **Maturity** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| **Best For** | General purpose | Docker/K8s | High traffic |

---

## My Decision: Traefik

I chose **Traefik** for our infrastructure. Here's why:

### 1. **Developer Parity**

This was the dealbreaker. With Traefik, developers run the exact same Docker Compose setup as production. No separate config files, no environment-specific tweaks. 

When a developer adds a new service, they just add labels to `docker-compose.yml`. It works locally, and it works in prod. No surprises.

### 2. **Cheap to Run**

Yes, Traefik uses more memory than Nginx (~50MB vs ~10MB). But we're talking about an extra 40MB. On a modern server with 2GB+ of RAM, this is negligible.

The time saved on configuration and maintenance far outweighs the tiny cost of extra memory.

### 3. **Lightweight Enough**

Traefik starts in seconds and handles our traffic without breaking a sweat. We're not serving millions of requests, so the performance difference between Traefik and Nginx doesn't matter.

For high-traffic scenarios, Nginx or HAProxy would be better. But for our use case, Traefik is plenty fast.

### 4. **Automatic SSL**

Traefik's Let's Encrypt integration is a game-changer. I don't have to think about SSL certificates. Traefik requests them, renews them, and handles everything automatically.

With Nginx, I'd need Certbot and cron jobs. With Traefik, it just works.

### 5. **Future-Proof**

We're moving toward a microservices architecture with Docker and Kubernetes. Traefik is built for this world. It integrates seamlessly with container orchestration platforms.

Nginx can do this too (with extra tooling), but Traefik does it natively.

---

## When I'd Choose the Others

### **Choose Nginx if:**
- You need maximum performance and minimal resource usage
- You have a static infrastructure that doesn't change often
- You're comfortable with manual config management
- You need a web server + reverse proxy in one

### **Choose HAProxy if:**
- You're running high-traffic, mission-critical services
- You need advanced load balancing algorithms
- Performance is your top priority
- You have dedicated ops engineers to manage it

### **Choose Traefik if:**
- You're using Docker or Kubernetes
- You want developer parity between environments
- You value automation over raw performance
- You want built-in SSL management

---

## Final Thoughts

There's no "best" reverse proxy. It depends on your needs.

For us, **Traefik** hit the sweet spot: easy to configure, great developer experience, and lightweight enough for our infrastructure. The automatic service discovery and SSL management saved us countless hours.

If you're running a containerised stack and want dev/prod parity, give Traefik a try. If you need raw performance or have a static setup, stick with Nginx or HAProxy.

Either way, you can't go wrong. They're all excellent tools.

---

**Resources:**
- [Traefik Documentation](https://doc.traefik.io/traefik/)
- [Nginx Documentation](https://nginx.org/en/docs/)
- [HAProxy Documentation](https://www.haproxy.org/#docs)
