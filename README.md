<div align="center">
  <br />
    <img src="public/readme/readme-hero.webp" alt="Project Banner">
  <br />

  <div>
<img src="https://img.shields.io/badge/-Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" />
<img src="https://img.shields.io/badge/-TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
<img src="https://img.shields.io/badge/-Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
<img src="https://img.shields.io/badge/-Clerk-6C47FF?style=for-the-badge&logo=clerk&logoColor=white" />
<img src="https://img.shields.io/badge/-Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white" />
<img src="https://img.shields.io/badge/-PostHog-F54E00?style=for-the-badge&logo=posthog&logoColor=white" />
<img src="https://img.shields.io/badge/-OpenAI-412991?style=for-the-badge&logo=openai&logoColor=white" />
<img src="https://img.shields.io/badge/-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" />
  </div>

  <h3 align="center">Pageloom | AI Website Builder</h3>
</div>

## 📋 <a name="table">Table of Contents</a>

1. ✨ [Introduction](#introduction)
2. ⚙️ [Tech Stack](#tech-stack)
3. 🔋 [Features](#features)
4. 🤸 [Quick Start](#quick-start)

## <a name="introduction">✨ Introduction</a>

Pageloom turns a resume, or a few lines about yourself, into a designed one-page website. You describe who you are and an AI agent writes the page live, section by section, right in front of you. Then you edit it by hand or just ask for changes, and one click publishes it at `/s/your-name`. Start from a blank prompt or pick one of three templates (a personal site, a product launch, a local business) and let the AI rewrite it for you.

Under the hood, Pageloom is built like a real product with paying users. The editor and the AI change a site through the same small set of functions, and every change is cleaned before it's saved, so published pages never run untrusted code. Plans and limits come from Clerk Billing, every AI call is traced in PostHog with its tokens and cost, and a feature flag, an experiment and a survey decide how the product grows.

The repo also ships an AI-user runner: AI agents that sign up, build, publish and pay (or don't) on the live site in real browsers, so you can see how the product behaves before real users arrive.

## <a name="tech-stack">⚙️ Tech Stack</a>

- **[Next.js](https://nextjs.org)** is a full-stack React framework. Pageloom uses the App Router, Server Actions, Cache Components and route handlers that stream the AI build into the editor. Published pages are rendered on the server and load no JavaScript except a tiny view counter.

- **[TypeScript](https://www.typescriptlang.org)** is a typed superset of JavaScript. It keeps the whole app in strict mode, from the site format to every analytics event.

- **[Tailwind CSS](https://tailwindcss.com)** is a utility-first CSS framework. It styles the app and the generated sites, where section HTML uses Tailwind classes and the theme's colors and fonts.

- **[Clerk](https://clerk.com)** is an authentication and user management platform. It handles sign-up and sign-in with email, Google and GitHub, and Clerk Billing runs the Free and Pro plans, checkout and plan checks.

- **[Prisma](https://www.prisma.io)** is a TypeScript ORM, used here with **[Prisma Postgres](https://www.prisma.io/postgres)**. It stores sites, drafts, published versions and AI usage, with typed queries and migrations.

- **[PostHog](https://posthog.com)** is an open-source product analytics platform. It covers product analytics, session replay, error tracking, LLM analytics, feature flags, an A/B experiment and an in-app survey, all from one typed events file.

- **[OpenAI](https://platform.openai.com)** provides the AI models behind the builder. They write the design brief, each section, chat edits and template fills, using structured outputs.

- **[Vercel](https://vercel.com)** hosts the app, and **[Vercel Blob](https://vercel.com/docs/vercel-blob)** stores uploaded profile and project images.

- **[Playwright](https://playwright.dev)** is a browser automation library. It drives the real browsers of the AI-user runner.

- **[CodeRabbit](https://www.coderabbit.ai)** is an AI code review tool that checks pull requests and suggests fixes.

## <a name="features">🔋 Features</a>

👉 **Prompt to Page**: Describe yourself or paste a resume. The AI writes a design brief, then builds the page one section at a time, streaming each section into the editor.

👉 **Templates**: Three built-in templates (personal site, product launch, local business), each with its own structure and design.

👉 **Visual Editor**: Click to select, double-click to edit text, and use the floating toolbar to link, hide, duplicate or delete, with desktop and phone preview and undo for every change.

👉 **Chat Edits**: Ask the agent for changes in plain words, or select something first to apply the request only to it. Every AI change shows up as a card with its own Undo button.

👉 **Restyle in One Place**: Change the accent color, font pairing, corners and light or dark mode, or let the AI restyle the whole page.

👉 **Safe by Design**: Every change is cleaned before it's saved. No scripts, event handlers, iframes or forms, and images only from our own storage or Unsplash and Pexels.

👉 **One-Click Publishing**: Pages go live at `/s/your-name`, rendered on the server, with link previews from your own share title and description.

👉 **Dashboard and Visitor Stats**: See every site, its status, views over time and where visitors come from.

👉 **Plans and Paywall**: Free and Pro plans from Clerk Billing. When the AI edits run out, a paywall replaces the AI action, and editing by hand is always free.

👉 **Analytics, Flags and Experiments**: Typed PostHog events, a flag that sets the Free allowance, an experiment on which model writes the first draft, a survey after the first build, session replay and error tracking.

👉 **AI Users**: A runner that sends AI personas through the live site in real browsers and checks that their events reached PostHog.

And many more, including code architecture and reusability.

## <a name="quick-start">🤸 Quick Start</a>

Follow these steps to set up the project locally on your machine.

**Prerequisites**

Make sure you have the following installed on your machine:

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/en) (version 24)
- [pnpm](https://pnpm.io/) (Package Manager)

**Cloning the Repository**

```bash
git clone https://github.com/SAHAYAHENIHT/pageloom-builder.git
cd pageloom-builder
```

**Installation**

Install the project dependencies using pnpm:

```bash
pnpm install
```

**Set Up Environment Variables**

Create a new file named `.env.local` in the root of your project and add the following content:

```env
# PostHog
NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN=
NEXT_PUBLIC_POSTHOG_HOST=https://us.i.posthog.com
POSTHOG_PROJECT_ID=
POSTHOG_PERSONAL_API_KEY=

# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up

# OpenAI
OPENAI_API_KEY=

# Prisma Postgres
DATABASE_URL=

# Vercel Blob
BLOB_READ_WRITE_TOKEN=
NEXT_PUBLIC_BLOB_HOST=
```

Replace the placeholder values with your real credentials. You can get these by signing up at: [**PostHog**](https://posthog.com), [**Clerk**](https://clerk.com), [**OpenAI**](https://platform.openai.com), [**Prisma**](https://www.prisma.io/postgres) and [**Vercel**](https://vercel.com).

**Set Up the Services**

- **Database**: create the tables with `pnpm db:migrate`.
- **Clerk Billing**: enable Billing in the Clerk dashboard and add a user plan with the key `pro` ($9/month).
- **PostHog** (optional): add a `free-ai-allowance` flag whose payload is the Free plan's AI edits a month, and a `first-draft-model` experiment with `strong` and `fast` variants. Without them, Free gets 10 edits and every first draft uses the stronger model.

**Running the Project**

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the project.

**Running the AI Users (optional)**

The `swarm/` folder holds the AI-user runner. It sits outside the app and reads the same `.env.local`. Each AI user gets a persona, opens the site in a real Chrome browser with `?swarm=<persona>` (so every event it sends is marked as simulated), signs up with a Clerk test email, and decides for itself whether to publish, give up or upgrade.

```bash
pnpm exec playwright install chromium
SWARM_BASE_URL=http://localhost:3000 pnpm swarm --pilot
pnpm swarm:cleanup --yes
```

The first command installs the browser, the second runs 5 AI users and then checks PostHog, and the third deletes the test users and their sites. Point `SWARM_BASE_URL` at your own deployment, never someone else's. See [`swarm/README.md`](swarm/README.md) for the user limit, the budget and every option.
