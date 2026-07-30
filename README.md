# PathPilot

**Explore every path. Choose with clarity.**

PathPilot is a career and higher-education decision support platform for
students after Class 10, Class 12, diploma, undergraduate, or postgraduate
study. It turns academic background, interests, aptitude, personality,
budget, and goals into transparent, weighted pathway recommendations —
explained, not just guessed.

> **Status: Phase 1 of 7.** Project setup, design system, routing, layout,
> landing page, and 404 page are implemented. See [Development Phases](#development-phases)
> below for what's coming next.

---

## Problem statement

Students choosing a stream, course, or career after a milestone exam rarely
see the full map of options — only the one or two paths their school or
family happens to know. Multiple valid routes to the same career (e.g. four
different ways to become a Software Developer) are rarely shown side by
side, and generic "top courses" lists don't account for an individual's
interests, ability, personality, or budget.

## Solution overview

PathPilot asks structured questions across five dimensions — interests,
aptitude, personality, career values, and academic/financial constraints —
then scores every career and education path in its local dataset against a
transparent, configurable weighted model. Every recommendation shows the
reasoning behind the match, alternative routes to the same outcome, and a
personal roadmap to act on it.

## Key features (full product scope)

- Multi-step onboarding with conditional questions per education level
- ~35 interest, ~25 aptitude, ~30 personality, and ~20 career-value questions
- Adaptive question groups that deepen based on early answers
- Transparent weighted recommendation engine with editable weights
- Results dashboard with radar/bar/comparison charts (Recharts)
- Higher Education Explorer and Career Explorer with rich filtering
- Multiple-pathway routes for 40+ careers ("many doors, one destination")
- "What if I change my choice?" scenario simulator
- Up-to-three-way career/course comparison
- Personal roadmap builder with task tracking
- Entrance exam, scholarship, and salary explorers
- Printable, browser-based career-guidance report
- Admin-style local data management demo (CRUD + JSON import/export)
- Light/dark themes, full keyboard access, mobile-first responsive design

## Screenshots

_Add screenshots here as the UI is built out in later phases:_

- `docs/screenshots/landing-hero.png` — Landing page hero
- `docs/screenshots/results-dashboard.png` — Results dashboard (Phase 3)
- `docs/screenshots/career-detail.png` — Career detail page (Phase 4)

## Technology stack

| Layer | Choice |
|---|---|
| Framework | React 18 + TypeScript |
| Build tool | Vite |
| Styling | Tailwind CSS with a custom design-token layer |
| Routing | React Router v6 |
| Animation | Framer Motion |
| Charts | Recharts |
| Icons | Lucide React |
| Forms | React Hook Form + Zod |
| Data | Local TypeScript/JSON files (no backend required) |
| Persistence | `localStorage` (profiles, assessments, bookmarks, roadmap) |

No paid APIs and no backend are required to run the app. The data layer is
structured so a real backend (Firebase, Supabase, or a custom API) can be
swapped in later behind the same `services/` interfaces.

## Recommendation engine (design, implemented in Phase 3)

Each career and education path carries trait tags, eligibility rules, and
preference-compatibility values. A student's assessment answers are
converted into category scores (0–100) per dimension, then combined with
configurable weights:

| Dimension | Default weight |
|---|---|
| Interests | 25% |
| Aptitude | 20% |
| Academic eligibility | 15% |
| Personality | 10% |
| Work preferences | 10% |
| Budget & duration | 8% |
| Career values | 7% |
| Location & opportunity preference | 5% |
| **Total** | **100%** |

Hard eligibility rules (e.g. required subjects, minimum education level)
filter the candidate pool before scoring; nothing is ever randomly ranked.
Every result surfaces which answers contributed most to the score and what
would improve eligibility.

## Folder structure

```text
src/
  assets/
  components/
    common/       # ErrorBoundary, ThemeToggle, ComingSoon, shared UI
    layout/        # Navbar, Footer, RootLayout, MobileBottomNavigation
      home/         # Landing-page section components
    assessment/    # Phase 2
    careers/       # Phase 4
    education/     # Phase 4
    charts/        # Phase 3+
    roadmap/       # Phase 5
    reports/       # Phase 6
  pages/           # Route-level pages
  data/            # Local datasets (careers, paths, exams, etc.)
  hooks/
  context/         # ThemeContext (Phase 1), AssessmentContext (Phase 2)
  services/        # Data-access layer (swap-ready for a future backend)
  utils/           # storage.ts and other pure helpers
  types/           # Shared TypeScript types
  constants/       # routes.ts and other app-wide constants
  styles/          # globals.css (design tokens, light/dark themes)
```

## Installation

```bash
npm install
```

## Running locally

```bash
npm run dev
```

Then open the URL Vite prints (default `http://localhost:5173`).

## Building for production

```bash
npm run build
npm run preview   # serve the production build locally
```

## Data architecture

All domain data lives in `src/data/*.ts` as typed arrays (see
`src/types/index.ts` for the `Career` and `EducationPath` shapes). Phase 1
ships only landing-page demonstration content (`homeContent.ts`); Phases 3–6
add the full career, education path, entrance exam, scholarship, and salary
datasets described in the project spec, all following the same schema so
the recommendation engine and UI components never need to branch on
dataset version.

## Ethical disclaimer

Career matches, salary ranges, demand ratings, and future-scope estimates
in PathPilot are **informational, not guaranteed outcomes**. They can vary
by country, institution, industry, employer, economic conditions, and
individual performance. PathPilot does not diagnose personality,
intelligence, or mental health, does not discriminate on gender, religion,
caste, disability, region, or family background, and does not replace
professional career counselling — students are encouraged to discuss major
decisions with parents, teachers, counsellors, and qualified professionals.

## Development phases

1. **Project setup** — folder structure, theme system, routing, layout, landing page, 404 ✅ *(this phase)*
2. **Onboarding & assessments** — multi-step onboarding, interest/aptitude/personality/preference question flows, autosave
3. **Recommendation engine** — weighted scoring, eligibility filtering, adaptive questions, results dashboard
4. **Explorers** — Higher Education Explorer, Career Explorer, detail pages, search, filters, bookmarks
5. **Pathways & planning** — multiple pathway routes, comparison, what-if simulator, roadmap builder
6. **Resources & reporting** — entrance exams, scholarships, salary explorer, future scope, printable report
7. **Admin & polish** — admin data page, JSON import/export, testing, performance, README finalisation

Each phase ships complete, working code for every file it touches — no
placeholders, no "add your own data here."

## Future improvements

- Optional backend (Firebase/Supabase) for account sync across devices
- Real, verified regional salary and demand data sources
- Counsellor/parent collaborative view
- Multi-language question sets
- Offline-first PWA packaging

## Contribution guide

This is currently a single-track phased build. If extending it: keep new
data in `src/data/` following the existing `Career`/`EducationPath` types,
keep business logic (scoring, filtering) inside `src/services/` and
`src/utils/` rather than inside components, and run `npm run lint` before
committing.

## Licence

MIT — see `LICENSE` (add your preferred licence file before publishing).

## Author

Built as a student portfolio / demonstration project.
