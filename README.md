# SnippNXT

SnippNXT is a **Code Intelligence & Student Code Snippet Organizer** built with Next.js 16, React 19, Prisma (SQLite/LibSQL), Tailwind CSS v4, and the Vercel AI SDK.

It combines repository-level code intelligence (file browsing, dependency graphs, issue tracking, test suite monitoring, hybrid code search, and streaming AI assistance) with a database-backed snippet organizer grouped by folders/courses and tags.

For a full architectural breakdown and database specification, see [PROJECT_SPEC.md](./PROJECT_SPEC.md).

---

## Features

- **Dashboard**: Overview of indexed repositories, analyzed files, open issues, AI query metrics, and recent workspace activity.
- **Repository Intelligence**: Browse repository files in an IDE-style viewer, inspect dependency graphs, track code issues, and review test suites.
- **Student Snippet Organizer (`/snippets`)**: Create, edit, favorite, archive, and filter code snippets by course/folder and color-coded tags. Includes a REST API (`/api/snippets`) for VS Code extension integration.
- **Hybrid Code Search (`/code-search`)**: Local semantic vector similarity (word + character 3-gram cosine similarity) combined with keyword/BM25-style matching across snippets and repository files.
- **Streaming AI Assistant (`/ai-assistant` & In-File Explain)**: Powered by `gemini-2.5-flash` (or `gpt-4o-mini` / local offline fallback) via the Vercel AI SDK.

---

## Tech Stack

- **Framework**: Next.js `16.4.2` (App Router, Turbopack, Server Actions, Route Handlers)
- **UI**: React `19.3.0`, TypeScript `^5`, Tailwind CSS v4
- **Database**: SQLite (`dev.db`) via Prisma `7.10.1` + `@prisma/adapter-libsql`
- **AI**: Vercel AI SDK (`ai` `^7.0.146`), `@ai-sdk/google`, `@ai-sdk/openai`

---

## How to Run the Project

### 1. Prerequisites
- **Node.js** and **npm** installed.

### 2. Environment Configuration
Ensure a `.env` file exists in the project root:

```env
DATABASE_URL="file:dev.db"

# Free Google Gemini API Key (recommended): https://aistudio.google.com/
GEMINI_API_KEY="your_gemini_api_key_here"

# Optional OpenAI API Key
OPENAI_API_KEY=""
```

> **Note:** If no `GEMINI_API_KEY` or `OPENAI_API_KEY` is provided, the AI assistant automatically falls back to a local deterministic response mode.

### 3. Install Dependencies & Set Up the Database
```bash
npm install
npx prisma generate
npx prisma db push
npx prisma db seed
```

### 4. Start the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Other Useful Commands

```bash
npm run build        # Create a production build
npm run start        # Run the production server
npm run lint         # Run ESLint
npx tsc --noEmit     # Run TypeScript type checking
```
