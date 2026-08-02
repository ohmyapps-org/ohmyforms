# OhMyForms

> A browser-only form builder. Create forms, share them, collect responses, no backend and no account required.

OhMyForms lets you build forms with a drag-and-drop editor, publish them behind a public link or an embeddable iframe, and review the answers in a per-form response table. Everything is persisted in the browser's `localStorage`, so there is no server, no database, and no sign-up. It is aimed at makers who want a self-contained forms tool that never leaves their machine.

## Features

- **Drag-and-drop builder** — reorder fields with `@dnd-kit` sortable lists; every field is edited in a dedicated settings panel
- **12 field types** in five categories:
  - Text: short text, long text, email, number
  - Date & time: date, datetime
  - Choice: single select, multi select
  - Media: file upload, signature
  - Layout: section divider, statement
- **Conditional logic** — show or hide fields based on the value of other fields, with operators `equals`, `not equals`, `contains`, `is empty` and `is not empty`
- **Public form page** — every form gets a shareable URL (`/form/:formId`) where respondents submit directly
- **Embeddable view** — an iframe-friendly route (`/embed/:formId`) to drop a form into any site
- **Response collection** — submitted answers are stored locally and shown in a table per form
- **Per-form settings** — accent color, submit button label, success message, and optional redirect URL after submit
- **Local persistence** — all schemas and responses are kept in `localStorage` (`ohmyforms-schemas` and `ohmyforms-responses`) through Zustand's `persist` middleware

## Tech stack

- React 19 + TypeScript (strict)
- Vite
- TailwindCSS v4
- Zustand v5 (state + `localStorage` persistence)
- `@dnd-kit` (drag-and-drop)
- `react-hook-form` (public form rendering and validation)
- `react-router-dom` v7 (routing)
- `lucide-react` (icons)
- OxLint for linting

## Getting started

Requires [Bun](https://bun.sh).

```bash
bun install
bun dev
```

Open [http://localhost:5173](http://localhost:5173).

## Scripts

| Script              | Description                        |
| ------------------- | ---------------------------------- |
| `bun dev`           | Start the Vite dev server          |
| `bun run build`     | Type-check and build to `dist/`    |
| `bun run lint`      | Run ESLint                         |
| `bun run preview`   | Preview the production build       |

## License

Apache-2.0

---

Part of the OhMy suite: OhMyForms, OhMyDocs, OhMyMail, OhMyGrid, OhMyCharts, OhMyGantt. A family of small, focused web tools with a browser-only philosophy.
