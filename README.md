# Zoho CLM — Contract Lifecycle Management Frontend

This project contains the finalized **UI03 — Terracotta Dashboard** for the Zoho CLM frontend. The other UI concepts and the design-switching gallery have been removed.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build tool:** Vite
- **Styling:** Tailwind CSS v4
- **Charts:** Recharts
- **Icons:** Lucide React
- **Routing:** React Router

## Finalized Design

The application opens directly to UI03 at `/ui03`.

UI03 includes:
- Terracotta-themed sidebar and navigation
- Contract status donut chart with six statuses
- Search and date-range controls
- Pending contracts list
- Contract review modal
- New contract form
- Contracts repository
- Templates catalog
- Approvals queue

## Project Structure

```text
src/
  components/
    charts/
      StatusDonutChart.tsx
    common/
      ClmModals.tsx
      FilterControls.tsx
      NewContractButton.tsx
      SearchBar.tsx
      SectionView.tsx
    navigation/
      navConfig.ts
  context/
    ClmContext.tsx
    useClm.ts
  data/
    clmData.ts
  designs/
    UI03/
      UI03Dashboard.tsx
  lib/
    utils.ts
  pages/
    approvals/
      ApprovalsPage.tsx
    contracts/
      ContractsPage.tsx
    templates/
      TemplatesPage.tsx
  types/
    clm.ts
```

## Setup and Run

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open the local URL printed by Vite. The default route `/` redirects to `/ui03`.

## Build and Lint

```bash
npm run build
npm run lint
```

## Frontend Demonstration Notice

The current application uses sample data and local React state. Contract creation, review actions, period filtering, and workflow interactions are frontend demonstrations. No backend API, authentication, database persistence, or real e-signature integration is connected.
