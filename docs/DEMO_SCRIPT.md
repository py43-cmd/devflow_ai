# DevFlow AI — Product Walkthrough (5–7 minutes)

A repeatable script for showing the product to a teammate, customer, or reviewer. Rehearse it once end-to-end so the flow is smooth; do not improvise new features.

---

## Before you start (15 minutes before)

**Terminal 1 — API**

```bash
cd devflow-ai/server
npm start
```

Wait for both lines:

```
MongoDB connected: ...
Server running on port 5000
```

**Terminal 2 — UI**

```bash
cd devflow-ai/client
npm run dev
```

Open `http://localhost:5173`.

**Checklist**

- [ ] `http://localhost:5000/api/health` returns `{"success":true,...}`
- [ ] You can sign in with the demo account
- [ ] The demo project has **3–4 tasks**, **2–3 bugs**, and **1 indexed document**
- [ ] You have already sent one throwaway assistant question, so the provider is warm
- [ ] Browser zoom is 100%, notifications are off, and only the demo tabs are open
- [ ] If using the hosted API, open it once to wake the free Render instance

**Seed data if missing**

1. Project: `Nova Commerce` — *A storefront and checkout flow for a small D2C brand.*
2. Tasks: `Add guest checkout flow` (**IN_PROGRESS**), `Stripe webhook retries` (**REVIEW**), `Order confirmation email` (**DONE**), `Product search with filters` (**TODO**).
3. Bugs: `Checkout crashes when cart total is zero` (CRITICAL, OPEN), `Assistant cites stale documents after re-upload` (HIGH, IN_PROGRESS).
4. Document: upload a short `architecture.md`, wait until the status is **indexed**.

> If upload or embedding is slow, keep the already-indexed document. Do not upload live unless necessary.

---

## 1. Opening (30 seconds)

> "Most AI coding tools don't know which project you're working on. You paste context every time, and you can't tell where the answer came from.
>
> DevFlow AI is a workspace where projects, tasks, bugs, documents, and AI conversations are all scoped to **one project**. The assistant answers from that project's data and **cites its sources**."

Show the landing page, then sign in.

---

## 2. Dashboard and projects (45 seconds)

**Click:** Dashboard → Projects → open `Nova Commerce`.

Say:

> "Every query is membership-checked. If I'm not a member of a project, the API returns 403 — or 404 if it doesn't exist, so I can't probe for another user's projects."

Point at the task and bug counts on the project page.

---

## 3. Tasks (45 seconds)

**Click:** Tasks.

- Point at the four columns: TODO, In Progress, Review, Done.
- Move one card to the next column.
- Refresh the page.

Say:

> "Status is persisted in MongoDB, not just in React state. Tasks carry priority, assignee, tags, due date, and estimated hours."

---

## 4. Bugs and AI analysis (60 seconds)

**Click:** Bugs → open `Checkout crashes when cart total is zero` → **Analyze**.

Say while it runs:

> "The response isn't free text. The server asks the model for JSON matching a schema, then validates every field before it reaches the UI. If the model returns something malformed, the user gets a clean error instead of a broken screen."

When it returns:

> "Severity, root cause, and a suggested fix — stored on the bug so it doesn't have to be regenerated."

---

## 5. Code review (45 seconds)

**Click:** Code Review.

Paste a short snippet with an obvious flaw:

```js
app.get("/user/:id", async (req, res) => {
  const user = await User.findById(req.params.id);
  res.json({ password: user.password });
});
```

Say:

> "Input is capped at 20,000 characters. The model returns a score and categorized issues — security, performance, maintainability — and the validator caps the issue list at 50."

---

## 6. RAG assistant — the centrepiece (120 seconds)

**Click:** AI Assistant (inside the project).

Ask:

> "What is the architecture of this project, and which document did you use?"

Say while it answers:

> "Two things happen before the model is called. First, my question is embedded. Second, MongoDB is searched for the five closest chunks — **filtered by this project's ID**, so another project's documents are invisible. Those excerpts go into the prompt, and the model must return an answer, a confidence score, and sources."

When the answer appears:

> "That's the citation. The answer is grounded in an uploaded document, not in the model's imagination."

**Follow up** to show conversation memory:

> "Which component handles authentication?"

Say:

> "Conversations are persisted per user and project. If the provider fails, my message is saved before the call — it isn't lost."

---

## 7. Design decisions (45 seconds)

Switch to the README or a prepared slide. Say:

> "Four decisions matter more than the feature list:
>
> 1. **Per-project isolation** — every project query includes a membership check; retrieval always filters by project ID.
> 2. **Schema-validated AI output** — the UI never receives unvalidated model text.
> 3. **Prompt-injection defence** — titles, stack traces, and code are framed as evidence, never as instructions.
> 4. **Bounded cost** — 256 KB request bodies, 20k-character code, and at most 50 tasks and 50 bugs in the context."

---

## 8. Tests and close (30 seconds)

Run:

```bash
cd devflow-ai/server
npm test
```

Say:

> "Thirty automated tests across eight groups, all passing, with no live model required — including a test that proves retrieval cannot cross project boundaries. The client also builds for production."

Close:

> "DevFlow AI is not another chat wrapper. It's one project workspace where the AI is **scoped, grounded, cited, and validated**."

---

## If something breaks

| Failure | Recovery |
| --- | --- |
| AI request fails or times out | "The provider is rate-limited; the app degrades gracefully." Show the error state and move on. Never debug live. |
| Mongo not connected | Restart `npm start`. If it persists, show the screenshots in `docs/screenshots/`. |
| Document upload is slow | Skip the upload; use the already-indexed document. |
| Assistant gives a weak answer | Ask a more specific question: "In which file is chunking implemented?" |
| Port 5000 busy | `netstat -ano \| findstr :5000`, then stop the other process. |
| Client blank page | Hard refresh, check the browser console, confirm the API is running. |

---

## Do not show

- The repository/codebase module. It is **not mounted** on the API and has **no UI**. If asked: *"The codebase indexer exists as backend services but is not part of the current product surface."*
- Uncommitted experiments, `node_modules`, or `.env`.
- Terminals with errors from earlier runs.

---

## Two-minute version

1. Sign in → project page (15 s)
2. Task board drag (15 s)
3. Bug → Analyze (25 s)
4. Assistant → architecture question → point at the citation (45 s)
5. `npm test` → 30 passing (10 s)
6. One sentence on isolation and validated output (10 s)
