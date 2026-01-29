# Alis Nails Frontend

This is the frontend for **Alis Nails**, a web application for booking and managing nail services. This project is built with [Next.js](https://nextjs.org/) and [TypeScript](https://www.typescriptlang.org/).

## Features
- Modern, responsive UI for a nail salon
- Service listings (manicure, pedicure, addons)
- Booking interface (UI only, no backend functionality yet)
- Legal pages (Privacy Policy, Terms of Service)
- Modular component structure

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [pnpm](https://pnpm.io/) (or use npm/yarn if preferred)

### Installation

1. Clone the repository:
   ```sh
   git clone <repo-url>
   cd alis-nails
   ```
2. Install dependencies:
   ```sh
   pnpm install
   # or
   npm install
   # or
   yarn install
   ```

### Running the Development Server

```sh
pnpm dev
# or
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app in your browser.

## Project Structure

- `src/app/` — Next.js app directory (pages, layouts, routes)
- `src/components/` — Reusable UI components
- `src/types/` — TypeScript type definitions
- `public/` — Static assets

## Functionality Notice

> **Note:** This project is **frontend only**. No backend or database is included. Booking and other dynamic features are UI-only and do not persist data. To enable full functionality, a backend must be implemented in the future.

## License

This project is for educational/demo purposes. Please contact the author for production use or licensing.
