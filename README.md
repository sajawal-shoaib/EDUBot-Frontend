
# EDUBot

**Your syllabus, minus the stress.**

EDUBot is an AI-powered study companion built for university students. It brings AI chat, smart notes, auto-generated quizzes, flashcards, and a study planner together in one dashboard — so students spend less time organizing and more time actually learning.

## Features

- **AI Study Chat** — ask questions and get explanations, not just answers, in English or Roman-Urdu
- **Smart Notes** — write your own notes or generate structured ones from any topic
- **AI-Generated Quizzes** — turn any subject or document into a practice quiz, with an exam predictor for past papers
- **Flashcards** — build decks manually or generate them from your notes for spaced-repetition review
- **Study Planner** — plan your week around deadlines and exams
- **Progress Dashboard** — study hours, quiz scores, and subject mastery in one view
- **Dark mode**
- **Auth** — login/register flow with protected dashboard routes

## Tech Stack

- **React** + **Vite**
- **React Router** for routing
- **Tailwind CSS** for styling
- **Axios** for API requests
- **Recharts** for dashboard charts
- **Lucide React** for icons
- **clsx** + **tailwind-merge** for conditional class handling

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
git clone https://github.com/sajawal-shoaib/EDUBot.git
cd EDUBot
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

This points the app at your backend API. If it's not set, it falls back to `http://localhost:5000/api/v1` for local development.

### Run the dev server

```bash
npm run dev
```

The app will be available at `http://localhost:5173` (or whichever port Vite assigns).

### Build for production

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/       # Reusable UI pieces, grouped by feature (chat, notes, quiz, dashboard, etc.)
├── constants/        # Route paths, nav config, color tokens
├── hooks/            # useAuth, useTheme
├── layouts/          # AuthLayout, DashboardLayout
├── lib/              # Axios instance
├── pages/            # Route-level pages (landing, login, register, dashboard, chat, notes, quiz, ...)
├── routes/           # App route definitions
├── services/         # API calls per feature (auth, chat, notes, quiz, ...)
├── ui/               # Design-system primitives (Button, Card, Input, Badge, ...)
└── utils/            # Helper functions and the cn() class utility
```

## Backend

This repo is frontend-only. It expects a REST API at the URL set in `VITE_API_BASE_URL`, with endpoints under `/auth`, `/chat`, `/notes`, `/quiz`, matching the calls in `src/services/`. Until a backend is connected, most data-fetching calls will fail gracefully and the UI will show empty/error states rather than crashing.
>>>>>>> 551d18ceaa341efd393c21c602d411b80d7ac9bb
