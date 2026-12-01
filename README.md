# Tip Calculator | 餐廳小費計數機

A mobile-first, responsive restaurant tip calculator and bill splitter built with React, TypeScript, Vite, and Tailwind CSS.

## Features

- **Tip Comparison**: Side-by-side comparison for `10%`, `15%`, `18%`, `20%`, and `25%`, plus a custom tip slider and numeric input (`0%–100%`) with instant tip and total calculation.
- **Rounding Options**: Calculate exact amounts, round to the nearest `$1`, or round up to the next `$1`.
- **Bill Splitting**: Dropdown selector for `1–20` people with per-person total and bill/tip breakdown.
- **System Theme Support**: Follows device Light/Dark mode (`prefers-color-scheme`) by default, with a manual `Auto / Light / Dark` toggle.
- **Bilingual (繁體中文 / English)**: Automatically detects device language (`zh` → Traditional Chinese, otherwise English) with a one-click language switcher.

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4 + Lucide Icons
- **Testing & Linting**: Vitest + Oxlint

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start local development server |
| `npm test` | Run unit tests with Vitest |
| `npm run lint` | Run Oxlint checks |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build locally |

## Project Structure

```text
src/
├── App.tsx                 # Main UI and responsive layout
├── i18n/
│   └── translations.ts     # Traditional Chinese & English strings + language detection
├── utils/
│   ├── calculator.ts       # Tip, rounding, and bill-splitting logic
│   └── calculator.test.ts  # Unit tests for calculator logic
├── index.css               # Tailwind CSS v4 entry & dark mode variant
└── main.tsx                # App entry point
```

## License

© 2026 PlanckBit. All rights reserved.
