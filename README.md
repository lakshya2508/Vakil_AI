# Vakil AI | Nyay.ai

A Next.js and TypeScript prototype for exploring Indian legal questions. The chat interface keeps a conversation history and sends requests through a server-side route.

**[Try the free Vakil AI skill on Agensi](https://www.agensi.io/skills/vakil-ai)** · The companion skill guides your AI agent through Indian judgment briefs and citation checks in English, Hindi or Marathi. Try asking “Which paragraphs record the parties’ arguments, and what did the court actually order?” Use public or redacted documents and verify the cited passages before relying on the result.

[Chat interface](src/hooks/useChat.ts) · [API route](src/app/api/chat/route.ts) · [Validation](src/lib/validation.ts) · [Provider adapter](src/lib/anthropic.ts)

## Follow a request

```mermaid
flowchart TD
  A[Chat message] --> B[Check request limit]
  B -->|Over limit| C[HTTP 429]
  B -->|Allowed| D[Validate message history]
  D -->|Valid| E{Cached answer available?}
  E -->|Yes| F[Return answer]
  E -->|No| G[Gemini adapter]
  G -->|Success| F
  G -->|Attempts exhausted| H[Offline template]
```

**Demo limits.** The provider adapter can return a local template when model requests fail. A displayed answer alone does not confirm a live model call. Use fictional examples, avoid confidential details and verify citations against primary sources. The cache and rate limiter hold state in process memory.

## Run four checks without a provider key

With Node.js 24, run this from the repository root. No dependency installation is needed for this command.

```bash
node --test checks/rate-limit.test.mjs
```

The [tests](checks/rate-limit.test.mjs) check allowance countdown, rejection at the limit, independent client buckets and renewal after expiry. They exercise [the limiter](src/lib/rateLimit.ts) directly. The full app requires the setup below.

---

## Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | Next.js 14 (App Router), TypeScript |
| Styling    | Tailwind CSS                        |
| AI         | Gemini via server-side adapter|
| Backend    | Next.js API Routes                  |

---

## Project Structure

```
nyay-ai/
├── src/
│   ├── app/
│   │   ├── api/chat/route.ts     # Chat API route
│   │   ├── globals.css           # Global styles & resets
│   │   ├── layout.tsx            # Root layout + metadata
│   │   └── page.tsx              # App shell
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx       # Collapsible sidebar
│   │   │   ├── TopBar.tsx        # Model selector + actions
│   │   │   └── Badges.tsx        # Compliance footer badges
│   │   ├── chat/
│   │   │   ├── Welcome.tsx       # Landing / welcome screen
│   │   │   ├── ChatWindow.tsx    # Scrollable message list
│   │   │   ├── Message.tsx       # User + AI message bubbles
│   │   │   ├── InputBar.tsx      # Text input + chips
│   │   │   └── TypingIndicator.tsx
│   │   └── ui/
│   │       └── Icon.tsx          # Reusable SVG icon
│   ├── constants/
│   │   ├── colors.ts             # Navy · Indigo · White palette
│   │   ├── icons.ts              # All SVG path strings
│   │   └── data.ts               # Nav, prompts, acts, history
│   ├── hooks/
│   │   └── useChat.ts            # All chat state & API logic
│   ├── lib/
│   │   └── anthropic.ts          # Gemini adapter (legacy filename)
│   └── types/
│       └── index.ts              # Shared TypeScript types
├── .env.local.example
├── next.config.js
├── tailwind.config.ts
└── tsconfig.json
```

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

```bash
cp .env.local.example .env.local
```

For live requests, set your Gemini key in the server-side `.env.local` file. Keep this file out of version control.

```env
GEMINI_API_KEY=your_key_here
```

### 3. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Build for production

```bash
npm run build
npm start
```

---

## Features

- **AI Legal Chat** — Gemini integration with an Indian law system prompt
- **Collapsible Sidebar** — Navigation, chat history, and user profile
- **Model Selector** — Switch between Nyay Pro / Standard / Research
- **Welcome Screen** — Quick-action cards + Indian Acts tag pills
- **Rich Message Rendering** — Markdown-lite with bold, lists, citations
- **Legal Disclaimer** — Shown on every AI response
- **Footer badges** — Visual labels only. They do not establish certification or compliance.
- **Typing Indicator** — Animated dots while awaiting the response

---

## Colour Palette

| Token     | Value     | Usage                    |
|-----------|-----------|--------------------------|
| Navy 950  | `#05061A` | Canvas background        |
| Navy 900  | `#080B22` | Sidebar                  |
| Indigo    | `#6C63FF` | Primary accent           |
| Indigo dim| `#4F48C4` | Hover / dim states       |
| White     | `#FFFFFF` | Primary text             |
| Lavender  | `#9B9FCE` | Secondary text           |

---

## License

MIT © Nyay.ai
