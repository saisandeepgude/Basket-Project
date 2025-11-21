# Basket Front-End

Modern React implementation of the Content Supply Technology shopping basket exercise. The UI consumes the local basket API defined at the repository root and fulfils the interaction and visual requirements described in `SPEC.md`.

## Prerequisites

- Node.js ≥ 18
- Basket API running locally on port 3000 (`npm install && npm start` from the repository root to start the provided Express server).

## Getting Started

```bash
cd frontend
npm install
npm run dev
```

Open the printed URL (defaults to `http://localhost:5173`) in your browser. The app will automatically fetch the basket data from `http://localhost:3000/api/basket`.

### Production Build

```bash
npm run build
npm run preview
```

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   └── basket/       # Basket UI building blocks
│   ├── hooks/            # Custom hooks (basket state + actions)
│   ├── services/         # API integrations
│   ├── styles/           # Global styles
│   ├── types/            # Shared TypeScript interfaces
│   ├── utils/            # Formatting + calculation helpers
│   ├── App.tsx           # Root component
│   └── main.tsx          # Entry point
└── README.md
```

## Design Decisions

- **Vite + React + TypeScript** keeps the toolchain lightweight while providing fast refresh and excellent DX.
- **Custom hook (`useBasket`)** centralises data fetching, business rules, and checkout submission so components stay presentational.
- **Utility modules** provide single-responsibility helpers for currency formatting, totals, and validation, ensuring easy testability.
- **Responsive CSS** recreates the spec’s clean card layout, supports tablet/mobile breakpoints, and styles action buttons per brief.
- **Accessibility touchpoints** include semantic tables, labelled controls, live regions for totals, and disabled states for actions.

## Assumptions & Limitations

- Product names in the API response are unique and can be used to derive stable row identifiers.
- VAT is fixed at 20% and applied to the subtotal before rounding to the nearest penny.
- The simulated checkout POST uses a blank URL per the specification; replace it with a real endpoint when integrating for production.
- No unit tests are included to keep the focus on the UI/UX build, but the modular structure is designed for easy test coverage.


