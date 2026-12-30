# Transit Operations Management (TOM)

Multi-agency web platform concept for transit operations. React 18 + Vite, plain JavaScript and CSS. No backend: everything shown is invented demo data. This repository is public.

## Commands

- `npm ci` installs the locked dependency versions
- `npm run dev` starts the app
- `npm test` runs the tests (needs Node 22.22.2+ or 24.15+)
- `npm run build` creates the production build

Run `npm test` and `npm run build` before calling a change finished. Pull requests run both.

## Rules

- Label demo data as demo wherever it appears, including CSV exports. Never present it as live or real.
- Never add real agency, employee or rider data, or keys and passwords.
- Don't hard-code one agency's policies (targets, shift rules, statuses). Make them configurable data.
- Keep demo data separate from verified operational data.
- Keep the UI accessible (labelled controls, keyboard use, not colour alone) and working on phones.
- Don't reformat files you aren't otherwise changing.
- Add or update tests when behaviour changes. Never skip or weaken a test to make it pass.

## Structure

- `src/data.js`: demo records and columns for each module
- `src/ModuleView.jsx`: shared table, search, status filter and export for all modules
- `src/App.jsx`: layout, navigation, Overview and alerts
- `src/csv.js`: CSV download

To add a table module, add an entry to `modules` in `src/data.js` and an item with the same name to `nav` in `src/App.jsx`. The first column must be a unique ID.
