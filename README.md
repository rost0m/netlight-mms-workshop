# MMS Workshop

E-commerce demo app with a Next.js frontend and NestJS backend.

## Prerequisites

- Node.js 22.x

## API (NestJS)

```bash
cd api
npm install
npm run start:dev
```

Runs on **http://localhost:3001**

Available endpoints:

- `GET /products` — list all products
- `GET /products/:id` — get a single product

## Frontend (Next.js)

Create `my-project/.env` before starting the dev server:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_GITHUB_URL=https://github.com/your-org/your-repo
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

> `NEXT_PUBLIC_GA_ID` is optional for local development. `NEXT_PUBLIC_GITHUB_URL` is required — update it to your actual repo URL.

```bash
cd my-project
npm install
npm run dev
```

Runs on **http://localhost:3000**
