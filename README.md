# 🛡️ SASHAKT: Urban Governance Command Center

SASHAKT is a real-time, executive-level Command Center designed to eliminate urban governance bottlenecks. By providing automated escalation and high-level spatial visibility into municipal grievance resolution, it shifts administration from reactive to proactive.



## ✨ Core Architecture & Features

* **Automated SLA Escalation Engine:** A dynamic Node.js backend that tracks grievance timelines and auto-escalates priority breaches.
* **"Antigravity" Glassmorphism UI:** A highly optimized Next.js frontend utilizing Framer Motion for weightless, floating data cards designed to reduce cognitive load.
* **Smart Polling Ingestion:** Real-time data synchronization (`useLiveData`) without the overhead of WebSockets or UI flickering.
* **Live Spatial Telemetry:** Geospatial mapping (Leaflet) of active grievance hotspots across the jurisdiction.
* **Containerized Microservices:** Fully containerized backend API and PostgreSQL database using Docker for rapid deployment.

## 🛠️ Tech Stack
* **Frontend:** Next.js (App Router), React, Tailwind CSS, Framer Motion, Leaflet.js
* **Backend:** Node.js, Express.js, PostgreSQL
* **Infrastructure:** Docker, Docker Compose

## 📂 Monorepo Structure
This repository contains the complete full-stack architecture:
* `/sashakt-client` - The Next.js Antigravity Frontend
* `/project-sashakt` - The Node.js/Express SLA Backend & API Gateway

## 🚀 Quick Start Guide

### 1. Boot up the Backend (API & Database)
Ensure Docker is running, then execute:
```bash
cd project-sashakt
docker compose up --build