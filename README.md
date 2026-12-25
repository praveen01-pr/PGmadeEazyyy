<div align="center">

# PG Made Eazy — Full-Stack Coliving & PG Marketplace

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-10b981?style=for-the-badge&logo=vercel&logoColor=white)](https://p-gmade-eazyyy.vercel.app)
[![Java](https://img.shields.io/badge/Java-17-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)](https://openjdk.org/)
[![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.1-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

</div>

## Problem & Solution

- **Problem:** Students and working professionals searching for Paying Guest (PG) accommodations face fragmented listings, broker commissions, and manual cash-booking tracking.
- **Solution:** **PG Made Eazy** removes the middleman with a decoupled **React 19 + Spring Boot 3.1 (JWT)** marketplace featuring verified owner listings, 30-day rolling monthly stays, dual online (**PayPal Sandbox**) / offline payment flows, and automated SMTP booking notifications.

---

## Key Features

- **Role-Based Platform (Seeker · Provider · Admin):** Dedicated portals for tenants to discover/book rooms, owners to manage properties/requests, and admins to verify listings before publishing.
- **Dynamic Multi-Faceted Search:** Filter PGs by city, locality, price range, category (Boys / Girls / Unisex), and amenities (Wi-Fi, AC, Power Backup, Meals).
- **Flexible Monthly & Short-Stay Bookings:** Supports indefinite monthly rentals locked to 30-day billing intervals alongside `PENDING` / `CONFIRMED` booking tracking and saved wishlists.
- **Dual Payment & Async Alert Pipeline:** Integrates **PayPal REST Sandbox** OAuth2 checkout, offline cash reservation, **Cloudinary** image uploads, and asynchronous **JavaMailSender** email alerts.

---

## Architecture & Tech Stack

```mermaid
graph TD
    A["React 19 + Vite 6 Client (Vercel)"] <-->|"JWT + JSON REST API"| B["Spring Boot 3.1 API (Java 17 / Docker)"]
    B <-->|"Spring Data MongoDB"| C[("MongoDB Atlas")]
    B -->|"OAuth2 Checkout"| D["PayPal Sandbox API"]
    B -.->|"Async SMTP"| E["Gmail SMTP"]
    A -->|"Media Upload"| F["Cloudinary"]
```

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite 6, Tailwind CSS v4, React Router v7, Axios, Lucide Icons, React Hot Toast, js-cookie |
| **Backend** | Java 17, Spring Boot 3.1, Spring Security, HMAC-SHA256 JWT (`jjwt`), Spring Data MongoDB, JavaMailSender |
| **Database & Infra** | MongoDB Atlas, Cloudinary, PayPal REST API, Docker (`backend/Dockerfile`), Vercel & Render |

---

## Local Setup & Quick Start

### 1. Backend (`Spring Boot` · Port `8080`)

Configure `backend/src/main/resources/application.properties` (MongoDB URI, JWT secret, SMTP credentials, PayPal Sandbox client ID/secret), then run:

```bash
cd backend
mvn spring-boot:run
```

Or run via Docker:

```bash
cd backend
docker build -t pgmadeeazy-backend .
docker run -p 8080:8080 pgmadeeazy-backend
```

### 2. Frontend (`React + Vite` · Port `5173`)

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Live Deployment & Author

- **Live Frontend:** [p-gmade-eazyyy.vercel.app](https://p-gmade-eazyyy.vercel.app)
- **Author:** [R. Praveen Prakash](https://github.com/praveen01-pr) · [Portfolio](https://praveenprakash.vercel.app) · [LinkedIn](https://www.linkedin.com/in/praveenprakash04)
