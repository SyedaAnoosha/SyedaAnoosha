<!--
  Graphics: build/brand.mjs writes assets/brand (edit the copy there, then `npm run brand`).
  Numbers: build/stats.mjs writes assets/generated, daily via .github/workflows/stats.yml.
-->
<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/brand/banner-dark.svg">
  <img src="assets/brand/banner-light.svg" alt="Syeda Anoosha Iqtidar. I build web products end to end: the schema, the API and the screen. Full-stack engineer at Nexcell Solutions, remote from Pakistan." width="100%">
</picture>

<p>
  <a href="https://www.linkedin.com/in/syeda-anoosha/"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/brand/link-linkedin-dark.svg"><img src="assets/brand/link-linkedin-light.svg" alt="LinkedIn" height="36"></picture></a>
  <a href="mailto:anushazaidi06@gmail.com"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/brand/link-email-dark.svg"><img src="assets/brand/link-email-light.svg" alt="Email" height="36"></picture></a>
  <a href="https://syedaanoosha.vercel.app"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/brand/link-portfolio-dark.svg"><img src="assets/brand/link-portfolio-light.svg" alt="Portfolio" height="36"></picture></a>
  <a href="https://syedaanoosha.vercel.app/Syeda-Anoosha-Iqtidar-CV.pdf"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/brand/link-cv-dark.svg"><img src="assets/brand/link-cv-light.svg" alt="CV" height="36"></picture></a>
</p>

</div>

<div align="center"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/brand/divider-dark.svg">
  <img src="assets/brand/divider-light.svg" alt="" role="presentation" width="100%">
</picture></div>

## About

I'm a full-stack software engineer at [Nexcell Solutions](https://www.nexcellsolutions.com/), working remotely from Pakistan for a team in London. I like owning a feature end to end: the schema, the API and the screen, with a machine-learning model somewhere in the middle more and more often.

What I enjoy most are the decisions behind reliable software: how the data is structured, what stops two requests from booking the same slot, who is allowed to see a record, and how to keep an AI model away from decisions it shouldn't make.

> **Right now**
> - Building a multi-tenant operations platform at Nexcell: time-zone-aware bookings, role-scoped access and calendar sync
> - Open to backend and full-stack software engineering roles

<div align="center"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/brand/divider-dark.svg">
  <img src="assets/brand/divider-light.svg" alt="" role="presentation" width="100%">
</picture></div>

## Experience

| Where | What I did | When |
| :-- | :-- | :-- |
| **Nexcell Solutions**<br>Full Stack Engineering Intern · Remote, London | Booking rules with row locking so two requests can never double-book; role- and branch-scoped access; two-way Google and Microsoft 365 sync | Dec 2026 – now |
| **Effective Risk Management**<br>Software Engineering Intern · Remote, Australia | Deterministic risk scoring with bounded LLM classification, resumable SEC EDGAR pipelines and a full-stack marketplace | Jun – Aug 2026 |
| **10Pearls**<br>Data Science Intern · Remote | End-to-end 72-hour air quality forecasting with MLOps automation and model explainability | Dec 2025 – Feb 2026 |
| **Buildables**<br>AI Fellow · Remote | A RAG-grounded prompt optimisation platform and a voice-to-voice AI assistant | Aug – Nov 2025 |
| **TIERS Limited**<br>Django Intern · Remote | Full-stack web apps with Django REST Framework and React, including custom authentication | Jun – Aug 2025 |
| **BitsPro**<br>Backend Developer Intern · Hyderabad | REST APIs in Go with GORM, covered by unit and integration tests | Jan – Apr 2024 |

<div align="center"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/brand/divider-dark.svg">
  <img src="assets/brand/divider-light.svg" alt="" role="presentation" width="100%">
</picture></div>

## Tools I work with

| | |
| :-- | :-- |
| **Languages** | `Python` `TypeScript` `JavaScript` `Go` `Dart` `SQL` `HTML` `CSS` |
| **Backend** | `FastAPI` `Django` `Django REST Framework` `Flask` `Node.js` `Express` `SQLAlchemy` `Pydantic` `Alembic` `Stripe` |
| **Frontend & mobile** | `React 19` `Next.js` `React Native` `Flutter` `Tailwind CSS v4` `Vite` `Redux Toolkit` `Zustand` `TanStack Query` |
| **Data** | `PostgreSQL` `Supabase` `Neon` `MongoDB Atlas` `Firebase Firestore` `Pinecone` `MySQL` |
| **AI & ML** | `PyTorch` `TensorFlow` `LightGBM` `XGBoost` `scikit-learn` `LangChain` `RAG` `LoRA fine-tuning` `SHAP` `Hopsworks` |
| **Testing & delivery** | `Pytest` `Playwright` `GitHub Actions` `JWT & RBAC` `Postman` `Docker` `Vercel` `Render` |

<div align="center"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/brand/divider-dark.svg">
  <img src="assets/brand/divider-light.svg" alt="" role="presentation" width="100%">
</picture></div>

## Featured projects

| Project | What it does | Links |
| :-- | :-- | :-- |
| **Practicable** | Learning and commerce platform. 42-table PostgreSQL schema with 42 Alembic migrations, 157 REST endpoints, idempotent Stripe fulfilment, RBAC, immutable audit logs and one entitlement gate on every access path. 582 Pytest tests across 45 modules, plus Playwright end-to-end suites | [Code](https://github.com/SyedaAnoosha/practicable) |
| **Pearls AQI Predictor** | 72-hour air quality forecasts for Hyderabad. 45 features with no look-ahead bias; 5 models compared under `TimeSeriesSplit`, LightGBM best at R² 0.98 and RMSE 3.24. Hourly ingestion and daily retraining on GitHub Actions, with SHAP explanations | [Code](https://github.com/SyedaAnoosha/AQI-Predictor) · [Demo](https://hyderabad-pearls-aqi-predictor.streamlit.app/) |
| **FocusAid** | Productivity app for people with ADHD. Deterministic 4-factor task ranking so AI never biases the order; LLaMA 3, Gemma and Phi-2 fine-tuned with LoRA for task breakdown; 33 endpoints over a 7-table schema and a 20-screen React Native app | [Code](https://github.com/SyedaAnoosha/FocusAid) |
| **PromptTune** | Prompt optimiser grounded in a 384-dimension Pinecone index of prompt-engineering material, with deterministic parsing of the output into prompt, rationale and evaluation checklist | [Code](https://github.com/SyedaAnoosha/buildables-ai-fellowship-tasks/tree/main/Prompt-Engineering) |
| **Affordable Meals** | Budget and nutrition planner for UN SDGs 1 and 2. 17-endpoint Express API, 20 versioned migrations over 15 PostgreSQL tables, deterministic carbon scoring and LLM failover from OpenRouter to Groq to local data | [Code](https://github.com/SyedaAnoosha/AffordableMeals) · [Demo](https://affordable-meals.vercel.app) |

More on my [portfolio](https://syedaanoosha.vercel.app/projects), with the engineering decisions behind each one.

<div align="center"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/brand/divider-dark.svg">
  <img src="assets/brand/divider-light.svg" alt="" role="presentation" width="100%">
</picture></div>

## At a glance

<div align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/brand/glance-dark.svg">
  <img src="assets/brand/glance-light.svg" alt="At a glance: 3rd in my batch at MUET; 3.81 CGPA out of 4.0; 6 internships, five of them remote" width="100%">
</picture>
</div>

<div align="center"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/brand/divider-dark.svg">
  <img src="assets/brand/divider-light.svg" alt="" role="presentation" width="100%">
</picture></div>

## GitHub in numbers

<div align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/generated/overview-dark.svg">
  <img src="assets/generated/overview-light.svg" alt="GitHub totals: contributions in the last year, commits, pull requests, public repositories and stars" width="49%">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/generated/streak-dark.svg">
  <img src="assets/generated/streak-light.svg" alt="Current and longest contribution streak, and days with contributions" width="49%">
</picture>
<br>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/generated/languages-dark.svg">
  <img src="assets/generated/languages-light.svg" alt="Most used languages, by main language of public repositories" width="98%">
</picture>
<br>
<a href="https://syedaanoosha.vercel.app/#work"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/generated/activity-dark.svg">
  <img src="assets/generated/activity-light.svg" alt="Contribution calendar for the last 12 months, with the busiest days called out. Opens the interactive version on my portfolio." width="98%">
</picture></a>
</div>

<div align="center"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/brand/divider-dark.svg">
  <img src="assets/brand/divider-light.svg" alt="" role="presentation" width="100%">
</picture></div>

## Background

- **Education:** B.E. Software Engineering, Mehran University of Engineering and Technology, 2021 – 2025. Graduated 3rd in my batch with a 3.81 CGPA
- **Certifications:** Advanced Learning Algorithms and Supervised Machine Learning (DeepLearning.AI), Google Data Analytics Foundations, Introduction to Data Science (Cisco), Intermediate Python (DataCamp)
- **Community:** design and outreach with GDSC, Kubernetes Community Days Lahore and the Mehfooz Mustaqbil Foundation

<div align="center"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/brand/divider-dark.svg">
  <img src="assets/brand/divider-light.svg" alt="" role="presentation" width="100%">
</picture></div>

<p align="center">
  <b>Have a feature that needs one person to carry it from the database to the screen? I'd like to hear about it.</b><br>
  <a href="mailto:anushazaidi06@gmail.com">Email</a> &nbsp;·&nbsp;
  <a href="https://www.linkedin.com/in/syeda-anoosha/">LinkedIn</a> &nbsp;·&nbsp;
  <a href="https://syedaanoosha.vercel.app">Portfolio</a>
</p>
