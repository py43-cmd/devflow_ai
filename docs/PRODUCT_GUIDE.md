# DevFlow AI — Product Guide

**A project-aware developer workspace.** Plan work, track bugs, review code, generate API docs, and talk to an assistant that actually knows the project it is working on.

- **Repository:** <https://github.com/py43-cmd/devflow_ai>
- **Live app:** <https://devflow-ai-sage.vercel.app>
- **API:** <https://devflow-ai-cszx.onrender.com/api/health>
- **Stack:** React 19 · Vite 8 · Tailwind CSS 4 · Express 5 · MongoDB · OpenAI-compatible AI

---

## The problem

Developers already have a task board, an issue tracker, a notes app, and a chat window. The tools do not share context:

- The assistant does not know which project you are in.
- A bug report and the code that caused it live in different places.
- Generic AI answers have to be re-briefed on the same project every time.
- Uploaded specs are either ignored or pasted into a prompt by hand.

DevFlow AI makes **the project the unit of context**. Tasks, bugs, documents, conversations, and every AI answer are scoped to one project and one authenticated user. Retrieved documents are cited, and model output is validated before it reaches the UI.

---

## What it does

| Area | Capability |
| --- | --- |
| **Projects** | Create and manage projects with description, stack, repository URL, and members |
| **Tasks** | Kanban board with status, priority, assignee, tags, due date, estimated hours, filters, and detail pages |
| **Bugs** | Issue tracker with severity, status, language, stack trace, and **AI analysis** (severity, root cause, suggested fix) |
| **Code review** | Paste up to 20,000 characters; get a score plus categorized, prioritized findings |
| **API documentation** | Describe an endpoint; generate structured parameters, responses, errors, and examples |
| **Task generator** | Turn a feature description into a reviewable task breakdown |
| **AI assistant** | Multi-turn chat per project with citations to the task, bug, or document used |
| **Knowledge base** | Upload PDF, Markdown, JSON, SQL, YAML, or source files (≤10 MB); chunked, embedded, and retrieved with RAG |
| **Auth** | JWT sessions, bcrypt password hashing, protected client routes and API middleware |

Every AI call goes through one OpenAI-compatible provider layer. The same code works with OpenAI, Google Gemini, Groq, OpenRouter, or a local model by changing environment variables only.

---

## Screenshots

### Landing page

![DevFlow AI landing page](./screenshots/landing.jpg)

### Dashboard

![DevFlow AI dashboard](./screenshots/dashboard.jpg)

### Project board

| Projects | Tasks |
| --- | --- |
| ![Projects list](./screenshots/projects.jpg) | ![Kanban task board](./screenshots/tasks.jpg) |

### Bugs and AI studio

| Bug tracker | Project assistant |
| --- | --- |
| ![Bug tracker](./screenshots/bugs.jpg) | ![Project assistant](./screenshots/assistant.jpg) |

### Auth

| Sign in | Create account |
| --- | --- |
| ![Sign in](./screenshots/login.jpg) | ![Create account](./screenshots/register.jpg) |

### More screens

| Project details | Code review | Task generator |
| --- | --- | --- |
| ![Project details](./screenshots/project-details.jpg) | ![Code review](./screenshots/code-review.jpg) | ![Task generator](./screenshots/task-generator.jpg) |

---

## How it works

### User flow

```mermaid
flowchart LR
    A[Create account] --> B[Create a project]
    B --> C[Add tasks and bugs<br/>or upload documents]
    C --> D[Ask the assistant<br/>or run an AI tool]
    D --> E[Get a grounded answer<br/>with citations]
```

1. **Create a project.** Name, description, stack, and repository are stored on the project.
2. **Add context.** Tasks, bugs, and documents all attach to that project. Uploaded files are extracted, chunked, embedded, and indexed.
3. **Ask or generate.** The assistant retrieves the most relevant chunks for the current question and answers with citations. Structured tools return schema-validated JSON.
4. **Keep working.** Tasks move across the board, bugs get triaged, and conversations stay attached to the same project.

### Request path

```
Browser (React 19 + Tailwind)
  │  Axios + JWT
  ▼
Express 5 API
  ├── auth middleware + membership check
  ├── controller  →  service  →  Mongoose model  →  MongoDB Atlas
  └── services/ai → OpenAI-compatible provider (/chat/completions, /embeddings)
```

Controllers never call an AI provider directly. They go through `server/src/services/ai/`, which owns prompting, timeouts, schemas, and error mapping.

### RAG pipeline

```mermaid
flowchart TD
    A[Upload ≤10 MB] --> B[Extension allowlist]
    B --> C[SHA-256 duplicate check]
    C --> D[Extract text]
    D --> E[Chunk: 800 chars, 150 overlap]
    E --> F[Embed in batches of 20]
    F --> G[(documentchunks)]
    G --> H[Embed the question]
    H --> I[Cosine similarity<br/>projectId filter<br/>score ≥ 0.2]
    I --> J[Top 5 chunks]
    J --> K[Prompt with labelled evidence]
    K --> L[Answer + citations]
```

| Parameter | Value | Why |
| --- | --- | --- |
| Chunk size | 800 characters | Keeps a paragraph or code block together |
| Overlap | 150 characters | Preserves context across boundaries |
| Minimum chunk | 50 characters | Drops useless fragments |
| Embedding dimension | 1536 | Matches `text-embedding-3-small` |
| Retrieval top-K | 5 | Keeps prompts small and focused |
| Minimum score | 0.2 | Discards weakly related chunks |
| Offline fallback | Deterministic hash vector | Lets tests run without a live API key |

---

## Tech stack

| Layer | Technologies |
| --- | --- |
| **Client** | React 19, React Router 7, Vite 8, Tailwind CSS 4, Axios, Context-based auth |
| **API** | Node.js 18+, Express 5, Mongoose 9, Helmet, CORS allowlist, Multer |
| **Data** | MongoDB Atlas / local MongoDB — users, projects, tasks, bugs, documents, chunks, conversations, messages |
| **AI** | OpenAI-compatible chat + embeddings, per-feature JSON schemas, custom RAG pipeline |
| **Security** | JWT (7-day), bcrypt cost 12, project-scoped queries, untrusted-evidence fencing |
| **Testing** | `node:test`, 30 offline tests, no live model required |
| **Deploy** | Vercel (client), Render (API), MongoDB Atlas |

---

## Data model

```mermaid
erDiagram
    USER ||--o{ PROJECT : owns
    USER }o--o{ PROJECT : "member of"
    PROJECT ||--o{ TASK : contains
    PROJECT ||--o{ BUG : contains
    PROJECT ||--o{ PROJECT_DOCUMENT : has
    PROJECT ||--o{ CONVERSATION : scopes
    USER ||--o{ CONVERSATION : starts
    PROJECT_DOCUMENT ||--o{ DOCUMENT_CHUNK : "split into"
    CONVERSATION ||--o{ MESSAGE : contains
```

| Collection | Important fields |
| --- | --- |
| `users` | `name`, unique lowercase `email`, `password` (bcrypt, never returned), `role` |
| `projects` | `name`, `description`, `owner`, `members[{user, role}]`, `status`, `technologies`, `repositoryUrl` |
| `tasks` | `project`, `title`, `description`, `status`, `priority`, `assignee`, `tags`, `dueDate`, `estimatedHours` |
| `bugs` | `project`, `title`, `description`, `severity`, `status`, `language`, `code`, `errorMessage`, `aiAnalysis` |
| `projectdocuments` | `projectId`, `uploadedBy`, `originalName`, `mimeType`, `contentHash`, `status`, `chunkCount` |
| `documentchunks` | `documentId`, `projectId`, `chunkIndex`, `content`, `embedding[1536]`, `sourceMetadata` |
| `conversations` | `userId`, `projectId`, `title`, `lastMessageAt` |
| `messages` | `conversationId`, `userId`, `role`, `content`, `metadata{confidence, sources[], isError}` |

Indexes back the common paths: `{project, status}` and `{project, priority}` for tasks, `{projectId, documentId}` for chunks, `{userId, projectId, lastMessageAt}` for conversations.

---

## Why the AI layer stays reliable

| Failure mode | Control |
| --- | --- |
| Model returns prose instead of JSON | Request JSON output **and** validate against a per-feature schema; reject mismatches |
| Model returns the wrong shape | Dedicated validator per feature normalizes and rejects bad output |
| Provider down or rate-limited | Typed errors (`AI_NOT_CONFIGURED`, `AI_TIMEOUT`, `AI_PROVIDER_ERROR`, `AI_INVALID_RESPONSE`) mapped to safe HTTP statuses |
| Prompt injection through project data | Documents, code, and issue text are fenced as untrusted evidence; the system prompt forbids role changes and disclosure |
| Cross-project leaks | Every project query checks membership; retrieval always filters by `projectId` |
| Oversized prompts | Context capped (~50 tasks, ~50 bugs); code review limited to 20,000 characters |
| Oversized payloads | 256 KB JSON limit; 10 MB upload limit with an extension allowlist |
| Secrets in the browser | Provider key lives in server environment only |

---

## Requirements

**Runtime**

- Node.js **18 or newer**
- MongoDB — local instance or a free MongoDB Atlas cluster
- An AI API key for AI features (optional; the app runs without one)

**Environment**

Server:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/devflow
JWT_SECRET=replace-with-a-long-random-string
AI_PROVIDER=openai
AI_API_KEY=
AI_MODEL=gpt-4o-mini
AI_BASE_URL=https://api.openai.com/v1
AI_EMBEDDING_MODEL=text-embedding-3-small
AI_TIMEOUT_MS=30000
```

Client:

```env
VITE_API_URL=http://localhost:5000/api
```

See the root [README](../README.md#configuration) for the full variable table and a Gemini example.

---

## Local setup

```bash
git clone https://github.com/py43-cmd/devflow_ai.git
cd devflow_ai

cd server && npm install
cd ../client && npm install
```

Create `server/.env` from `server/.env.example`, then run both apps:

```bash
# terminal 1
cd server && npm run dev

# terminal 2
cd client && npm run dev
```

Open <http://localhost:5173>. The API health check is <http://localhost:5000/api/health>.

First run: register → create a project → add a task or bug → upload a document → wait for **indexed** → open the assistant.

---

## Testing

```bash
cd server
npm test
```

- 30 tests, 8 groups, `node:test` — no Jest, no external runner
- Covers extraction, chunking, embeddings, cosine similarity, strict project isolation, citation formatting, conversation validation, and failure persistence
- Fully offline: forces the deterministic embedding fallback
- Live provider check (separate): `npm run ai:check`

---

## Deployment

The client and API deploy separately.

| Part | Host | Key settings |
| --- | --- | --- |
| Client | Vercel | Root `client`, build `npm run build`, output `dist`; `/api/*` proxied to Render via `client/vercel.json` |
| API | Render | Root `server`, build `npm install`, start `npm start`, health `/api/health` |
| Data | MongoDB Atlas | Allow `0.0.0.0/0`; copy the SRV connection string |

The Vercel rewrite makes browser API calls same-origin, which removes the CORS preflight from the deployed path. Local development still uses `VITE_API_URL` or the default `http://localhost:5000/api`.

Deploy order: **Atlas → Render → Vercel**. If you call the API directly from another origin, also add it to `CLIENT_ORIGINS` on Render and redeploy.

Do not set `PORT` on Render; it is injected. See [README](../README.md#deployment) for the step-by-step checklist.

---

## Limitations and roadmap

Honest scope notes:

- **Repository indexing is not wired up.** `server/src/services/codebase/` (archive ingest, symbol graph, request-flow tracing) exists but is not mounted on a route and has no UI.
- **Vector search is linear.** Chunks are loaded per project and scored in Node. Fine for hundreds of chunks, not for hundreds of thousands — the next step is Atlas Vector Search or a dedicated vector store.
- **Uploads are stored on the API's local disk.** A stateless redeploy loses files; object storage is the production fix.
- **Offline embeddings are not semantic.** The deterministic fallback keeps tests and demos running; real retrieval quality needs a live embedding model.
- **JWT lives in `localStorage`.** HttpOnly cookies with CSRF protection would be safer.
- **No rate limiting or pagination yet.** AI endpoints are protected by auth but not per-user quotas.

Roadmap: finish codebase indexing, move uploads to object storage, add vector search, per-user AI rate limits, and CI with GitHub Actions.

---

## Documentation index

| Document | Contents |
| --- | --- |
| [Product guide](./PRODUCT_GUIDE.md) | This document — problem, features, screenshots, architecture, requirements |
| [Design Q&A](./DESIGN_QA.md) | Engineering decisions and trade-offs |
| [Demo script](./DEMO_SCRIPT.md) | 5–7 minute product walkthrough |
| [Launch checklist](./LAUNCH_CHECKLIST.md) | Pre-launch verification and deploy steps |
| [README](../README.md) | Quick start, configuration, API surface, deployment |

Screenshots live in [`docs/screenshots/`](./screenshots/).

---

## License

ISC — see `server/package.json`.
