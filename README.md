# Traffic Prediction Frontend

This is the frontend for the Traffic Prediction system, built with **Next.js**, **TypeScript**, and **Shadcn UI**. It interacts with the backend API to display current traffic data and predicted traffic counts per zone.

---

## Features

- Display **current traffic** for multiple zones.
- Show **predicted traffic** for the next 30 minutes per zone.
- Modern UI built with **Shadcn UI**.
- Fully **TypeScript** typed for safer development.
- Responsive and fast, optimized for web.

---

## Tech Stack

- **Framework:** Next.js 13+
- **Language:** TypeScript
- **UI Library:** Shadcn UI
- **HTTP Client:** Fetch API (to call backend endpoints)
- **State Management:** React hooks

---

## Getting Started

### Prerequisites

- Node.js >= 18.x
- npm or yarn

### Installation

Clone the repository:

```bash
git clone https://github.com/Kamalpannu/trafficPredictor-Frontend

Install dependencies:
npm install
# or
yarn install


Add environment variable:
NEXT_PUBLIC_API_URL=http://yoururl


Run frontend locally:
npm run dev
# or
yarn dev
Open http://localhost:3000
to view the app.