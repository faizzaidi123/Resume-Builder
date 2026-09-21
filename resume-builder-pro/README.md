# Resume Builder Pro

A free, ATS-friendly resume builder built with React (Vite), Bootstrap 5, and plain CSS/JS.
No backend — authentication and saved resumes both live in your browser's `localStorage`.

## Tech stack
- React 18 (Vite)
- React Router v6
- Bootstrap 5
- HTML5 / CSS3 / ES6 — no paid libraries

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

To build for production:

```bash
npm run build
npm run preview
```

## How it works

- **Landing page** (`/`) — hero, template gallery preview, features, comparison table, testimonials, FAQ, footer.
- **Auth** (`/login`, `/signup`) — accounts are stored in `localStorage` under `rb_users`; the active session is
  tracked with `rb_session`. There is no password hashing — this is a front-end-only demo, not production auth.
- **Dashboard** (`/dashboard`, protected) — lists resumes stored per-account under `rb_resumes_<email>`. Create,
  duplicate, edit, or delete resumes, picking from all 25 templates via a filterable gallery.
- **Builder** (`/builder/:id`, protected) — a form on the left updates a live resume preview on the right.
  - **Photo upload**: add a headshot (stored as base64 in the resume's saved data); every template places it
    appropriately, or hides it for pure-ATS layouts.
  - **Auto-suggested skills**: pick a role/technology from the dropdown (`src/data/skillsDatabase.js`) and relevant
    skills appear as tappable chips — click to add/remove, no typing needed. A small "custom skill" field is still
    available for anything not covered.
  - **25 templates**: 5 structural layouts (Classic, Sidebar-left, Sidebar-right, Header Band, Minimal) in
    `src/components/resume/layouts/`, each themed 5 ways via `src/data/templateThemes.js` (palette + font pairing +
    photo shape). Switch templates anytime from the gallery button in the builder toolbar.
  - "Download PDF" triggers the browser's print dialog with print-specific CSS so only the resume paper prints —
    choose "Save as PDF" as the destination.

## Extra features added
- **Resume strength meter** — a live 0–100% score in the builder with a "next best step" hint, based on how complete the resume is.
- **Reorder experience/education** — up/down arrows to reorder entries without retyping.
- **More sections** — optional Projects, Certifications, and Languages sections, rendered across all 25 templates.
- **Backup & restore** — export any resume as a `.json` file (per-resume "⭳" button, or "Backup" in the builder toolbar) and re-import it later via "Import backup" on the dashboard. Useful since everything otherwise lives only in this browser's local storage.
- **Landing page additions** — a stats strip and a 3-step "How it works" section.

## Adding more templates
Add an entry to `TEMPLATES` in `src/data/templateThemes.js` with a `layout` (`classic` | `sidebar` | `band` | `minimal`),
a color/font theme, and a `photoShape`. No new component code is needed — the existing layout renderer picks it up
automatically.

## Notes
- All data is local to the browser/device. Clearing browser storage clears accounts and resumes.
- No external APIs or paid packages are used anywhere in the project.
