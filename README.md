# Gotam Dulhani — Portfolio

Personal portfolio of **Gotam Dulhani**, a Software Engineer at Astrik and final-year Computer Science student at FAST-NUCES, Karachi. The site showcases his work across full-stack engineering, AI/ML, and product-focused development.

**Live site:** [gotam-portfolio.vercel.app](https://gotam-portfolio.vercel.app) · **Projects archive:** [gotam-portfolio.vercel.app/projects](https://gotam-portfolio.vercel.app/projects)

[GitHub](https://github.com/Gotam-Dulhani) · [LinkedIn](https://www.linkedin.com/in/gotam-dulhani-47b35b289) · [Email](mailto:gotamdulhani272@gmail.com)

---

## Overview

This portfolio is designed as a fast, editorial-style showcase rather than a template. It includes:

- A lightweight Canvas 2D constellation hero visual with a custom motion system
- 25 projects with source links and live demos where available
- 62 skills across languages, frontend, backend, databases, AI/ML, GenAI, and DevOps
- 7 professional roles and internships
- Education and a downloadable CV
- Light and dark themes with persistent preference
- A Gemini-powered portfolio assistant available on every page

## Tech Stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 15 (App Router) |
| UI | React 19, Tailwind CSS 3 |
| Motion | Canvas 2D, CSS animations, native smooth scroll |
| Icons | Lucide React |
| Fonts | Geist, Instrument Serif |
| AI assistant | Google Gemini API (REST) |
| Deployment | Vercel |

## AI Portfolio Assistant

The floating assistant in the bottom-right corner answers questions about Gotam's background, projects, skills, experience, education, and contact details. It also provides contextual links to the relevant portfolio sections.

### What it does

- Answers in English, Urdu, or Roman Urdu depending on the question
- Suggests follow-up prompts for first-time visitors
- Returns safe, allowlisted navigation actions such as **Projects**, **Skills**, **Experience**, **CV**, **GitHub**, **LinkedIn**, and **Email**
- Refuses unrelated requests and prompt-injection attempts
- Falls back to a clear email contact option if the API is unavailable
- Keeps the API key server-side only

### How it works

1. The UI sends the conversation to `POST /api/chat`.
2. The route validates and trims the message history.
3. Gemini receives a system prompt built from `app/data/assistant-context.js`.
4. The response is parsed as structured JSON and checked against a strict action allowlist.
5. The client renders the reply and safe action links.

The assistant is intentionally scoped to Gotam's professional profile. It does not answer general coding questions, provide personal phone numbers, or make commitments on his behalf.

### Environment variables

Create a `.env.local` file in the project root:

```env
GEMINI_API_KEY=your_google_ai_studio_key
GEMINI_MODEL=gemini-3.5-flash-lite
```

| Variable | Required | Description |
| --- | --- | --- |
| `GEMINI_API_KEY` | Yes, for the assistant | Server-side Google AI Studio API key. Get one at [aistudio.google.com/apikey](https://aistudio.google.com/apikey). |
| `GEMINI_MODEL` | No | Gemini model ID. Defaults to `gemini-3.5-flash-lite`. For stronger reasoning, try `gemini-4-hydrogen`. |

> **Security:** Never expose this key in client-side code and never prefix it with `NEXT_PUBLIC_`. The key is only read inside `app/api/chat/route.js`. `.env.local` is gitignored and must not be committed.

The route also includes basic safeguards: request rate limiting, message-length limits, conversation-history limits, a 25-second upstream timeout, and server-side action validation.

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm
- A Google AI Studio API key for the assistant (optional if you only want to browse the portfolio)

### Local setup

```bash
git clone https://github.com/Gotam-Dulhani/gotam-Portfolio.git
cd gotam-Portfolio
npm install
```

Create `.env.local` using the variables shown above, then start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

The portfolio works without a Gemini key. The assistant will show an offline message until a valid key is added.

### Production build

```bash
npm run build
npm run start
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server with Turbopack |
| `npm run build` | Create an optimized production build |
| `npm run start` | Start the production server after a build |

## Project Structure

```text
app/
├─ api/
│  └─ chat/route.js          # Gemini-backed chat endpoint
├─ components/
│  ├─ portfolio-chat.jsx      # Floating AI assistant UI
│  ├─ hero.jsx                # Hero and profile visual
│  ├─ projects.jsx            # Featured projects
│  ├─ projects-gallery.jsx    # Project cards and filters
│  ├─ skills.jsx              # Skills explorer
│  ├─ experience.jsx          # Experience timeline
│  ├─ education.jsx           # Education section
│  └─ contact.jsx             # Contact section
├─ data/
│  ├─ assistant-context.js    # Assistant knowledge and system prompt
│  ├─ projects.js             # Project data
│  ├─ skills.js               # Skill categories
│  └─ experience.js           # Experience data
├─ projects/page.jsx          # Full project archive
├─ layout.js                  # Root layout and assistant mount
├─ page.js                    # Home page
└─ globals.css                # Theme tokens and global styles
public/
├─ Gotam.jpeg                 # Profile image
├─ resume.pdf                 # CV download
└─ Gotam-CV.pdf               # CV alternate filename
```

## Deployment

The site is deployed on Vercel.

1. Import the repository into Vercel.
2. Add `GEMINI_API_KEY` in **Project Settings → Environment Variables**.
3. Add `GEMINI_MODEL` if you want to override the default model.
4. Redeploy the project.

If the API key is missing in production, the assistant will show an offline message instead of failing silently.

## Contact

- **Email:** [gotamdulhani272@gmail.com](mailto:gotamdulhani272@gmail.com)
- **GitHub:** [github.com/Gotam-Dulhani](https://github.com/Gotam-Dulhani)
- **LinkedIn:** [linkedin.com/in/gotam-dulhani-47b35b289](https://www.linkedin.com/in/gotam-dulhani-47b35b289)
- **Location:** Karachi, Pakistan

---

© 2026 Gotam Dulhani. All rights reserved.
