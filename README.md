# Transit Operations Management (TOM)

An open-source, multi-agency web platform concept for public transit operations, workforce management and performance analytics.

## Current release: 0.1.0 — Foundation dashboard

This first release provides a responsive dashboard prototype with:
- Service delivery indicators and planned-versus-delivered chart
- Operator coverage and fleet availability indicators
- Operational alert list with filtering and dismissal
- CSV export of the sample alert list
- Responsive navigation and placeholder module views

**Important:** The current dashboard uses illustrative demo data. It is not connected to a transit agency, AVL/ITS platform, payroll, scheduling system or live fleet feed.

## Run locally

Requirements: Node.js 20 or later.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

To create a production build:

```bash
npm run build
npm run preview
```

## Planned modules

1. Workforce and operator scheduling
2. Spare-board and daily assignment management
3. Fleet and asset readiness
4. Service delivery and dispatch operations
5. Performance reporting and analytics
6. Multi-agency administration and role-based access

## Product principles

- Multi-agency by design
- Configurable rules rather than hard-coded agency policies
- Privacy, security and auditability
- Accessible, responsive user experience
- Clear separation between demo data and verified operational data

## Contributing

Issues and pull requests are welcome. Please discuss substantial changes in an issue before opening a pull request.

## License

The project is not yet licensed. A license should be selected and added before inviting reuse or external contributions. Until then, do not assume the code is available for unrestricted reuse.
