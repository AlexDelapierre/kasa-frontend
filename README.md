# Kasa

Rental platform between private individuals (properties, favorites and messaging). The interface is in French. Built with Next.js, React, TypeScript and Tailwind CSS.

## Prerequisites

- [Node.js](https://nodejs.org/) 24 (24.15 or higher)
- The back end API: [kasa-backend](https://github.com/AlexDelapierre/kasa-backend)

## Getting started

### 1. Start the back end

```bash
git clone https://github.com/AlexDelapierre/kasa-backend.git
cd kasa-backend
npm install
npm start
```

The API runs on `http://localhost:3000`. The database is created and filled with sample properties on the first start.

### 2. Start the front end

In a second terminal:

```bash
git clone https://github.com/AlexDelapierre/kasa-frontend.git
cd kasa-frontend
npm install
cp .env.example .env.local
npm run dev
```

The app is available on `http://localhost:3001`. Start the back end first: otherwise the front end takes port 3000.

## Environment variables

In `.env.local`:

- `API_URL`: the back end URL (`http://localhost:3000`)
- `SITE_URL`: the public URL of the front end, used by the sitemap (`http://localhost:3001`)

## Scripts

- `npm run dev`: start the development server
- `npm run build`: build for production
- `npm start`: start the production build
- `npm test`: run the unit tests
- `npm run lint`: check the code with ESLint
- `npm run format`: format the code with Prettier

## Good to know

- There is no demo account: create one from the sign up page.
- The sample hosts cannot log in. To try messaging from both sides, add a property with a first account, then contact its host with a second one.
