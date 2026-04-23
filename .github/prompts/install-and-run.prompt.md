---
description: "Install dependencies and start the API and frontend dev servers for this project. Use when setting up the project for the first time or after a fresh clone."
agent: "agent"
argument-hint: "Optional: skip-env to skip creating .env"
---

Set up and run the MMS Workshop project by following these steps in order:

## 1. Create frontend/.env (if it doesn't already exist)

Check whether `frontend/.env` exists. If it does not exist, create it with these defaults:

```
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_GITHUB_URL=https://github.com/your-org/your-repo
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

Inform the user that `NEXT_PUBLIC_GITHUB_URL` should be updated to their actual repository URL.

## 2. Install API dependencies

Run in the `api/` directory:
```bash
npm install
```

## 3. Install frontend dependencies

Run using the `--dir` flag so the working directory is always correct:
```bash
pnpm --dir frontend install
```

## 4. Start the API server (background)

Start in async/background mode from the `api/` directory:
```bash
npm run start:dev
```

Confirm it is listening on **http://localhost:3001** before proceeding.

## 5. Start the frontend dev server (background)

Start in async/background mode using the `--dir` flag:
```bash
pnpm --dir frontend run dev
```

Confirm it is listening on **http://localhost:3000**.

## 6. Report

Once both servers are running, tell the user:
- API → http://localhost:3001
- Frontend → http://localhost:3000
- Remind them to update `NEXT_PUBLIC_GITHUB_URL` in `frontend/.env` if they haven't already.
