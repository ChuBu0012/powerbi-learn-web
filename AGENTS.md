# AGENTS.md — PowerBI Re-Learning Project

Project-level instructions for agents working in `/Users/most-too/Desktop/PowerBI`.

## 1. Repository Overview

- `01/` – `16/`: Course materials for **Data Visualization (INT502 / INT520)** (`.vtt` transcripts, `.pdf` slides/exercises/solutions, `.xlsx`/`.csv`/`.json`/`.txt` datasets, `.docx`, `.pbix`).
- `06_present_week_skip/`, `12_exam_skip/`, `17_present_week_skip/`: Empty milestone folders representing skipped/exam/presentation weeks.
- `designs/apple/DESIGN.md`: Primary visual design system for the web app (Apple minimalist color-blocking: `#FFFFFF` canvas, `#F5F5F7` surface, `#0071E3` primary pill CTAs, `#2997FF` accent, `#B64400` decorative badges, zero drop shadows, 44px frosted nav, 980px editorial container, plus Dark mode `#090F16` / `#181D24`).
- `learning-web/`: Target directory for the Interactive Learning Web App (Static SPA).

## 2. Selected Skills (via `interactive-learning-router`)

When designing, building, or extending `learning-web/`, use these 3 core skills from `.agents/skills/`:

1. **`lesson-architecture`** — 17-week curriculum schema (`01`–`17`), hybrid pedagogy (`step-through` + `explore`), hash/path routing, `localStorage` persistence (`pbi-relearn:v1:*`), and pre-build schema validation.
2. **`ui-elements-and-design-system`** — Hero + Bento Hub, 3-Zone Interactive Studio, Timeline Story Spine, Step Bar, `Cmd/Ctrl+K` Search, keyboard navigation (`←`/`→`/`Esc`), ARIA accessibility, and `prefers-reduced-motion`, harmonized with `designs/apple/DESIGN.md`.
3. **`viz-algorithm-and-data`** — Step-Through Trace & Table Diff visualizations for explaining **DAX** evaluation (`CALCULATE`, `TOTALYTD`, `SUMX`, `FILTER`) and **Power Query** transforms (`Unpivot`, `Fill Down`, `Merge`, `Append`) interactively without heavy runtime engines.

Optional polish skills: `unslop-ui` (final UI/copy declutter pass) and `thai-natural-writing` (natural Thai prose).

## 3. Architecture & Conventions (`learning-web/`)

- **Stack**: React 19 + TypeScript + Vite + Tailwind CSS v4 + `react-router-dom` + `lucide-react` + `zod` + `vitest`.
- **Pattern**: Feature-based Modular SPA with strict Separation of Concerns:
  - `src/types/`: TypeScript interfaces & `zod` schemas.
  - `src/data/weeks/week01.ts` – `week17.ts`: Pure typed content modules (no UI/DOM logic).
  - `src/lib/`: Pure domain utilities (`search.ts`, `quiz.ts`, `storage.ts`) — no React/DOM imports.
  - `src/hooks/`: React state, `localStorage` sync, keyboard shortcuts, Fullscreen Slide Mode.
  - `src/components/` & `src/pages/`: Presentation components only.
- **Asset Pipeline**: `scripts/sync-assets.mjs` copies downloadable assets (`.pdf`, `.xlsx`, `.csv`, `.pbix`, `.docx`, `.json`, `.txt`; excluding `.vtt` and `.DS_Store`) into `public/downloads/<week>/` and generates `src/data/assets-manifest.json`.
- **Language & UX**:
  - Write explanations in clear Thai mixed with English technical terms, DAX/M formulas, and exact Power BI UI menu names.
  - Avoid walls of text: use progressive disclosure (Bento hub, 3-zone studio, story spine, step-by-step trace, slide mode) and follow `designs/apple/DESIGN.md`.

## 4. Verification

Before claiming completion on changes in `learning-web/`, run:
- `npx tsc --noEmit`
- `npx vitest run`
- `npm run build`
