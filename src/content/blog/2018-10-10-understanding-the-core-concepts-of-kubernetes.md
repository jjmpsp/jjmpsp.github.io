---
title: Understanding the core concepts of Kubernetes
date: 2018-10-10
tags: ["Kubernetes", "DevOps", "Infrastructure", "Containers", "Orchestration"]
description: A high-level overview of nodes, pods, deployments, services and the Kubernetes control plane, with a small working example.
archived: true
---

Kubernetes (K8s) has become the standard for container orchestration. But if you're coming from a traditional VPS background, the concepts can be overwhelming.

<!--more-->

### Why do we need it?

Docker makes it easy to package an app into a container and run it. Running *one* container on *one* server is simple. But what about twenty containers across five servers? Who restarts a container when it crashes? Who moves things around when a server dies? Who decides where new containers should go?

That's Kubernetes' job. At its core, Kubernetes manages **Pods**, which are the smallest deployable units. It ensures that your application is always running at the desired scale and handles the networking (Services) and storage (Persistent Volumes) automatically.

The big idea is that it's **declarative**. You don't tell Kubernetes "start three containers". You tell it "I want three copies of this app running", and it constantly works to make that true. If one disappears, it starts another one.

### Key Concepts

1. **Nodes**: The physical or virtual machines that make up the cluster.
2. **Pods**: One or more containers running together on a node. Containers in the same pod share an IP address and can share storage.
3. **Services**: An abstract way to expose an application running on a set of Pods as a network service. Pods come and go (and get new IP addresses each time), so a Service gives them one stable name and address and load balances between them.
4. **Deployments**: Declarative updates for Pods and ReplicaSets. A Deployment says what image to run and how many copies, and handles rolling out new versions without downtime.

### The architecture: control plane and worker nodes

A cluster is split into two halves:

- **The control plane** (sometimes called the master) makes the decisions:
  - the **API server** is the front door that everything (including `kubectl`) talks to,
  - **etcd** is the database where the cluster's desired state is stored,
  - the **scheduler** decides which node each new pod should run on, and
  - the **controller manager** runs the loops that keep reality matching the desired state.
- **Worker nodes** run your actual workloads. Each one runs a **kubelet** (an agent that starts and watches pods on that machine), a container runtime such as Docker, and **kube-proxy**, which handles the networking for Services.

### A small example

Here's a Deployment that runs three copies of Nginx, and a Service that puts them behind one address:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
spec:
  replicas: 3
  selector:
    matchLabels:
      app: web
  template:
    metadata:
      labels:
        app: web
    spec:
      containers:
        - name: nginx
          image: nginx:1.15
          ports:
            - containerPort: 80
---
apiVersion: v1
kind: Service
metadata:
  name: web
spec:
  selector:
    app: web
  ports:
    - port: 80
      targetPort: 80
```

Notice how the Service finds its pods: by **labels**, not by name. Anything labelled `app: web` gets traffic.

Apply it and have a look around:

```bash
kubectl apply -f web.yaml
kubectl get pods
kubectl get service web
```

Now try deleting one of the pods with `kubectl delete pod <name>`, then run `kubectl get pods` again. Kubernetes will already have started a replacement. That self-healing is the whole point!

### Where to start

The easiest way to play with this on your own machine is [Minikube](https://github.com/kubernetes/minikube), which runs a single-node cluster in a VM. The official Kubernetes tutorials are a great next step.

Kubernetes is complex, but once you understand the basic architecture of the control plane and the worker nodes, everything else starts to fall into place.
