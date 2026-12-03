# DevFlow AI — Launch Checklist

Use this before a release, a public demo, or a customer walkthrough. Work top to bottom; do not start new features during the freeze.

---

## 1. Freeze and verify (30 minutes)

- [ ] Stop feature work. Only fixes for blockers.
- [ ] `cd server && npm test` → **30 pass, 0 fail**
- [ ] `cd client && npm run build` → ends with `✓ built`
- [ ] `cd server && npm start` → **MongoDB connected** and the port
- [ ] `http://localhost:5000/api/health` → `{"success":true,...}`
- [ ] Sign in and click through every page once. Write down anything broken.
- [ ] `git status` is clean except intentional changes. Commit and push:

```bash
git add -A
git commit -m "release: <version>"
git push
```

> `server/.env` must not appear in `git status`. If it does, fix `.gitignore` before pushing.

---

## 2. Demo data (45 minutes)

A demo should never show an empty screen.

- [ ] Project: **Nova Commerce** with a one-line description and stack.
- [ ] 4 tasks spread across TODO / IN_PROGRESS / REVIEW / DONE.
- [ ] 3 bugs: one CRITICAL + OPEN, one HIGH + IN_PROGRESS, one RESOLVED with an AI analysis saved.
- [ ] 1 document uploaded and **`indexed`** — a short `architecture.md` that mentions:
  - React + Express + MongoDB,
  - JWT authentication,
  - chunking at 800 characters with 150 overlap.
  This makes assistant citations predictable.
- [ ] Run **one** bug analysis, **one** code review, and **one** task generation so every result screen has been seen.
- [ ] Ask the assistant two questions and confirm citations appear.
- [ ] Refresh the assistant page and confirm the conversation persists.

---

## 3. Screenshots (30 minutes)

- [ ] Capture, at 1440px wide, into `docs/screenshots/`:
  - landing page, sign in, create account,
  - dashboard, projects, project details,
  - task board, bug tracker, code review, task generator, assistant.
- [ ] Confirm no personal email, API key, or unrelated browser tab is visible.
- [ ] Optimize large files (JPEG quality ~90 keeps the folder around 1 MB).
- [ ] Reference the best four in the README and the full set in the [product guide](./PRODUCT_GUIDE.md).

---

## 4. Rehearse (45 minutes)

- [ ] Read [the demo script](./DEMO_SCRIPT.md) once end to end.
- [ ] Do a **timed** run: target 5–7 minutes.
- [ ] Do a second run with the network/AI failing on purpose; practise the recovery line.
- [ ] Say the two key sentences until they are automatic:
  - "Every project query includes a membership check, and retrieval always filters by project ID."
  - "AI output is requested as JSON and validated on the server before it reaches the UI."
- [ ] Prepare the 2-minute version for a short slot.

---

## 5. Deploy

### API — Render

- [ ] Root directory `server`; build `npm install`; start `npm start`
- [ ] Health check path `/api/health`
- [ ] Env set: `MONGO_URI`, `JWT_SECRET`, `CLIENT_ORIGINS`, `AI_PROVIDER`, `AI_API_KEY`, `AI_MODEL`, `AI_BASE_URL`, `AI_EMBEDDING_MODEL`, `AI_TIMEOUT_MS`
- [ ] `PORT` **not** set manually
- [ ] Health URL returns `{"success":true,...}`

### Client — Vercel

- [ ] Root directory `client`; framework Vite; build `npm run build`; output `dist`
- [ ] `client/vercel.json` rewrites `/api/:path*` to the Render API and falls back to `index.html`
- [ ] `destination` in that rewrite matches the current Render host
- [ ] Root domain loads the landing page, not a login redirect
- [ ] Deep link refresh works (`/dashboard`, `/projects`)

### API reachability

- [ ] `https://<client-domain>/api/health` returns `{"success":true,...}` (proves the proxy works)
- [ ] Browser devtools shows API calls to the **client** origin under `/api`, not the Render host
- [ ] No CORS errors in the console after register/login

### Smoke test the deployment

- [ ] Register a fresh account on the deployed client
- [ ] Create a project, task, and bug
- [ ] Run one AI action (watch for `502` on a cold or rate-limited provider)
- [ ] Upload a document; wait for **indexed**
- [ ] Ask the assistant and confirm a citation
- [ ] Reload and confirm the session and data persist

---

## 6. Safety pass (30 minutes)

- [ ] Rotate the AI API key if it has ever been screen-shared or committed. `git log --all -- server/.env` returns nothing.
- [ ] `server/.env.example` and `client/.env.example` contain no real values.
- [ ] Close unrelated browser tabs, terminals, and notifications.
- [ ] Use a clean browser profile (no extensions, 100% zoom).
- [ ] Charge the laptop; carry the charger.
- [ ] Keep an offline fallback: screenshots + a short screen recording + this checklist.
- [ ] Confirm the free Render instance is awake before the demo.

---

## 7. Known gaps — say this if asked

| Gap | What to say |
| --- | --- |
| Repository/codebase module | "Implemented as backend services and models, not mounted on the HTTP layer or exposed in the UI. Documented as a limitation." |
| Linear vector search | "Cosine similarity is computed over the project's chunks in Node. Fine at this scale; the production path is Atlas Vector Search." |
| Offline embeddings | "Deterministic fallback keeps tests and demos running. It is not semantic — real retrieval needs the embedding model." |
| No rate limiting | "Authenticated AI endpoints have no quota yet. It is on the roadmap." |
| JWT in `localStorage` | "Convenient for an SPA; an HttpOnly cookie with CSRF protection is the safer production choice." |
| Uploads on local disk | "A stateless redeploy loses uploaded files; object storage is the production fix." |

Do not hide these. A clear boundary is more credible than an inflated claim.

---

## 8. Release package

```
devflow-ai/
├── client/               (source only — no node_modules, no dist)
├── server/               (source only — no node_modules, no .env)
├── docs/
│   ├── PRODUCT_GUIDE.md
│   ├── DESIGN_QA.md
│   ├── DEMO_SCRIPT.md
│   ├── LAUNCH_CHECKLIST.md
│   └── screenshots/
├── README.md
├── render.yaml
└── .gitignore
```

Never include `.env`, `node_modules/`, `dist/`, or local uploads.

```bash
# Safe archive: only committed files
git archive --format=zip --output=devflow-ai.zip HEAD
```

`git archive` automatically excludes ignored and uncommitted files.

---

## Final 20 minutes

- [ ] API and client running, signed in, on the dashboard.
- [ ] Demo project open in a second tab.
- [ ] Terminal font enlarged for the `npm test` moment.
- [ ] Water. Deep breath.
