# Design Document — MyDeploy

## Project Name
MyDeploy — Portfolio-as-a-Service

## One-Line Description
A developer portfolio deployed with production-grade DevOps: Docker, CI/CD, cloud hosting, monitoring, and backups.

## Problem Statement
Reference: J1 — Portfolio-as-a-Service
Segment: Foundations of Cloud & DevOps

Recruiters visit portfolio sites. A site with HTTPS, fast load times, and visible infrastructure
signals real DevOps capability. This project builds that infrastructure from scratch.

## Developer
Name: Your Name
GitHub: github.com/YOUR_USERNAME

## Goals by Week
- Week 1: Repo, README, design doc, tech stack, environment setup
- Week 2: Working site, Dockerfile, GitHub Actions, first deployment
- Week 3: Monitoring, Docker Compose, chaos test, improved CI/CD
- Week 4: Custom domain, HTTPS, backups, Loom, resume bullets

## Tech Stack

| Layer        | Technology          | Reason                              |
|--------------|---------------------|-------------------------------------|
| Site         | Next.js (React)     | Fast, modern, widely used           |
| Container    | Docker multi-stage  | Reproducible builds, small image    |
| CI/CD        | GitHub Actions      | Free, integrates with GitHub natively|
| Hosting      | Fly.io              | Free tier, real cloud, fast deploys |
| Domain       | TBD (Week 4)        | Custom domain for credibility       |
| HTTPS        | Let's Encrypt       | Auto-managed by Fly.io              |
| Monitoring   | Uptime Kuma         | Self-hosted, full control           |
| Backups      | S3-compatible cron  | Automated, production habit         |

## Data Layer
This is not an ML project. Evidence of working infrastructure instead:
- [ ] Docker installed and first container runs
- [ ] GitHub Actions workflow validates on push
- [ ] Deployment script output logged

## What I Learned This Week
(Fill this in at the end of Week 1)
- ...