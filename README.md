# DevInsights SaaS 📊

[![CI Pipeline](https://github.com/arunb-lab/devinsights-saas/actions/workflows/ci.yml/badge.svg)](https://github.com/arunb-lab/devinsights-saas/actions/workflows/ci.yml)
[![Node Version](https://img.shields.io/badge/node-%3E%3D20.0.0-blue.svg)](https://nodejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Framework: React](https://img.shields.io/badge/framework-React--19-blue.svg)](https://react.dev/)
[![Build: Vite](https://img.shields.io/badge/build-Vite--8-green.svg)](https://vite.dev/)

**DevInsights** is a visually striking, premium SaaS Dashboard built for developers to monitor operations, manage subscriptions, view live telemetry logs, and generate API keys. Crafted using React 19, Vite, and custom glassmorphism styling.

---

## Key Features ✨

* 🖥️ **Premium Glassmorphic UI**: High-end cyberpunk design with glowing linear gradients, neon accents, and interactive responsive components.
* 🚦 **Live Operations Metrics**: Monitor Monthly Recurring Revenue (MRR), active API keys, latency charts, and CPU utilization.
* 📜 **Streaming Console Terminal**: Features a live simulated log stream from active worker nodes.
* 🔑 **Active API Key Manager**: Real-time generation, copying, and revocation of security tokens.
* 💳 **Billing & Subscriptions Hub**: Fully interactive visual plans selector (Starter, Pro, Enterprise) which adjusts active telemetry metrics across the application dashboard.
* 🧪 **Vitest Suite**: Unit tests using JSDOM for testing interactions and UI rendering.

---

## Installation & Local Execution 🚀

Follow these steps to run the application on your local machine:

### 1. Clone & Set Up
```bash
git clone https://github.com/arunb-lab/devinsights-saas.git
cd devinsights-saas
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Run Tests
To execute the JSDOM unit tests with Vitest:
```bash
npm run test
```

### 4. Build Production Bundle
To build the static assets for distribution:
```bash
npm run build
```

---

## CI/CD Pipeline 🤖
This project uses **GitHub Actions** for CI/CD. The configuration in `.github/workflows/ci.yml` validates:
1. Correct dependency installation (`npm install`).
2. Production build verification (`npm run build`).
3. Execution and completion of all Vitest unit tests (`npm run test`).

---

## Project Structure 📁

```
devinsights-saas/
├── .github/workflows/ci.yml    # CI pipeline definition
├── src/
│   ├── App.css                  # Component-specific styles
│   ├── App.jsx                  # Main SaaS application layout and state logic
│   ├── App.test.jsx             # Unit test suite
│   ├── index.css                # Base stylesheet and custom design tokens
│   └── main.jsx                 # Entrypoint bootstrap
├── index.html                   # HTML landing page
├── package.json                 # Project configuration
├── vite.config.js               # Vite environment configurations
└── README.md                    # Professional documentation
```

---

## License 📄
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
