# 🎙️ PropnexAI Voice Web - AI Automation & Calling Platform

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white"/>
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB"/>
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white"/>
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white"/>
  <img src="https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white"/>
  <img src="https://img.shields.io/badge/License-MIT-brightgreen?style=for-the-badge"/>
</p>

<p align="center">
  <strong>PropnexAI Voice Web</strong> is the customer-facing Next.js platform for AI voice calling, outbound campaign automation, interactive 3D landing experiences, white-label onboarding, employee dashboards, and real-time call analytics.
</p>

---

## ✨ Features

- **AI Voice & Outbound Campaigns:** Launch, monitor, reschedule, and force-stop automated outbound calling campaigns with live status feedback.
- **Interactive 3D Landing & Automation Hub:** Built with React Three Fiber, Framer Motion, and GSAP for sleek visual storytelling and responsive mobile modals.
- **Multi-Tenant & White-Label Onboarding:** Dedicated setup portal for custom domains, DNS instructions, logos, and OTP verification.
- **Employee & Company Dashboards:** Role-based call logs, credit sync, agent library assignment, and webhook-backed notifications.
- **Environment-Driven Configuration:** All API origins, admin links, telephony endpoints, guide URLs, and notification webhooks are read from environment variables — zero hardcoded URLs or credentials.

---

## 📥 Environment Setup

Create a `.env.local` file in the project root and configure your values before starting (never commit `.env*` files):

Key variable groups:
- **Database & Redis:** `DATABASE_URL`, `REDIS_URL`
- **Public URLs:** `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_ADMIN_URL`, `NEXT_PUBLIC_WHITE_LABEL_GUIDE_URL`
- **Server Origins:** `API_SERVER_URL`, `BACKEND_ORIGIN`, `MAIN_SERVER_URL`, `MAIN_WEBSITE_URL`
- **Telephony & Webhooks:** `BONVOICE_BASE_URL`, `BONVOICE_TOKEN`, `GOOGLE_APPS_SCRIPT_URL`, `APPS_SCRIPT_WEBHOOK_URL`

---

## 💻 How to Build & Run (For Developers)

Before you begin, ensure you have **Node.js (v18+)** and **npm** installed.

### Step 1 — Clone the Repository
```bash
git clone https://github.com/HelloWorld-Farhan/propnex-voice-web.git
cd propnex-voice-web
```

### Step 2 — Install Dependencies
```bash
npm install
```

### Step 3 — Run Locally (Development)
```bash
npm run dev
```
*Runs on `http://localhost:3000` by default.*

### Step 4 — Build for Production
```bash
npm run build
npm run start
```

---

## 👨‍💻 Author

**Farhan Khalid**  
📧 farhankhalid17968@gmail.com  
🔗 [LinkedIn](https://www.linkedin.com/in/farhan-khalid-117514259/)  
🐙 [GitHub](https://github.com/HelloWorld-Farhan)  

---

## 📄 License

```text
MIT License

Copyright (c) 2026 Farhan Khalid

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is furnished
to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
```

---

## 🌟 Support

If you found this project helpful, please consider giving it a ⭐ on GitHub!

<p align="center">Made with ❤️ in India</p>
