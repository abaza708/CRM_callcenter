# CRM Call Center Backend + Frontend

This bundle includes the static frontend and an Express backend that now uses Supabase instead of SQLite. Use the `.env.example` file to configure Supabase before starting the server.

## Quick start (Windows)
1. Add your Supabase credentials to a new `.env` file (see `.env.example`).
2. Double-click `run_project.bat`.
3. The script prefers **Bun**: it will run `bun install` if available, fall back to `npm install` otherwise, start the backend on port 4000 with `bun dev`/`node server.js`, and open `index.html` in your browser.
4. Stop the backend from the window titled **CRM Backend** with `Ctrl+C` when finished.

## Downloadable bundle
- Binary archives are not stored in git to avoid repository upload issues. Generate a fresh zip locally instead of pushing binaries:
  - Windows: run `scripts\make_bundle.bat` (optional zip filename as first argument).
  - macOS/Linux: run `./scripts/make_bundle.sh` (optional zip filename as first argument).
- If you prefer the manual command, you can also run `git archive --format=zip -o crm_callcenter_bundle.zip HEAD`.
- After creating the zip, unzip it, create your `.env` from `.env.example`, then run `run_project.bat` (Windows) or follow the manual start steps below.
- If your hosting provider rejects pushes with “Binary files are not supported,” remove generated archives before committing:
  - Linux/macOS: `bash scripts/clean_binaries.sh`
  - Windows: run `scripts\clean_binaries.bat`
  - Then run `git status` to confirm the zip (or other binaries) are gone and retry the push.

## Manual start (any OS)
1. Copy `.env.example` to `.env` and fill in `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `JWT_SECRET`.
2. Install dependencies with your preferred package manager:
   - `bun install` (recommended) or `npm install`
3. Start the backend:
   - `bun dev` for Bun (includes file watching) or `PORT=4000 node server.js`
4. Open `index.html` in your browser at `http://localhost:4000/index.html`.

## Supabase schema
Create the following tables in your Supabase project (SQL is compatible with Postgres):

```
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL,
  hire_date DATE,
  salary_rate INTEGER,
  status VARCHAR(20) DEFAULT 'active',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS leads (
  id SERIAL PRIMARY KEY,
  lead_name VARCHAR(255) NOT NULL,
  phone_number VARCHAR(50) NOT NULL,
  manager VARCHAR(255),
  chat_id VARCHAR(255),
  geo VARCHAR(255),
  stage VARCHAR(50) DEFAULT 'new',
  individual_request TEXT,
  call_source VARCHAR(50),
  payment_amount INTEGER,
  payment_status VARCHAR(20) DEFAULT 'pending',
  created_by INTEGER REFERENCES users(id),
  assigned_to INTEGER REFERENCES users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS call_attempts (
  id SERIAL PRIMARY KEY,
  lead_id INTEGER REFERENCES leads(id),
  operator_id INTEGER REFERENCES users(id),
  attempt_number INTEGER NOT NULL,
  call_result VARCHAR(50) NOT NULL,
  notes TEXT,
  duration INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## Troubleshooting
- Ensure `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are present in `.env` before launching.
- Use `bun install`/`npm install` again if you add or update dependencies.
- Ensure no other process is using port 4000.
