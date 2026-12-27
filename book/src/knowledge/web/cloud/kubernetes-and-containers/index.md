# Kubernetes & Containers

Container - a container is an environment meant to bring up whole programs with all their needs and code on one platform, so that their performance doesn't change when moving from computer to computer.

The goal is to run software with all its files, dependencies, folders and libraries. It doesn't matter where we run the software, it will run the same way, whether in the cloud, on a server, or on a random computer.

A container uses the physical computer in a way similar to a virtual machine: it sets up a "separation/isolation" with a private space for the software only. Meaning the container creates for itself all the file systems, services, etc. that it needs, separately from the host, but it still shares the kernel.

The most convenient tool for containers is docker.

[![Logo](../../../../assets/ddfb330434a3.png)Container VulnerabilitiesTryHackMe](https://tryhackme.com/room/containervulnerabilitiesDG)

Kubernetes is a system for managing containers. Its main purpose is to make the work of containers more efficient, especially when we're talking about dozens of containers.

Kubernetes' capabilities are to streamline processes, monitor the containers' functioning and so identify problems, route traffic, perform backups and more.

![](../../../../assets/4d70128e6904.png)

The best example is an international website that receives thousands of requests from lots of places around the world. If it were made of one container (meaning all of the site's code and operations sit inside one container), it would fall under load and you'd have to manually bring up another one every time. In contrast, when using Kubernetes, the chance of an overload situation is taken into account from the start, so Kubernetes can bring up another container if the main one fell, and so on with thousands of containers at once.

Kubernetes is configured using a yaml file named deployment.yaml, whose purpose is to define for Kubernetes how many and which containers to bring up.

[![Logo](../../../../assets/ddfb330434a3.png)Kubernetes HardeningTryHackMe](https://tryhackme.com/module/kubernetes-hardening)

[![Logo](../../../../assets/f5a89ecfed42.png)AWS penetration testing: A step-by-step guideHack The Box Ltd](https://www.hackthebox.com/blog/aws-pentesting-guide)

[![Logo](../../../../assets/f5a89ecfed42.png)Cloud Security Training | Hack The Box for Enterprisewww.hackthebox.com](https://www.hackthebox.com/business/professional-labs/cloud-labs-blacksky)
