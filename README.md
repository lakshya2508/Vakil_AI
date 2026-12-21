# Vakil AI | Nyay.ai

A Next.js and TypeScript prototype for exploring Indian legal questions. The chat interface keeps a conversation history and sends requests through a server-side route.

**[Try the free Vakil AI skill on Agensi](https://www.agensi.io/skills/vakil-ai)** · The companion skill guides your AI agent through Indian judgment briefs and citation checks in English, Hindi or Marathi. Try asking “Which paragraphs record the parties’ arguments, and what did the court actually order?” Use public or redacted documents and verify the cited passages before relying on the result.

[Chat interface](src/hooks/useChat.ts) · [API route](src/app/api/chat/route.ts) · [Validation](src/lib/validation.ts) · [Provider adapter](src/lib/anthropic.ts)

## Try the routing demo in under a minute

Use Node.js 24 in a fresh clone. The two npm commands need no dependencies, key or account.

```bash
git clone https://github.com/lakshya2508/Vakil_AI.git
cd Vakil_AI
npm run demo:offline
npm run check:offline
```

The clone requires network access. The demo and checks run locally. The demo passes a fictional follow-up and two language variants through the same example selector used by the chat route.

```text
Exact example -> bundled example
With prior context -> continue to adapter
Hindi qualifier -> continue to adapter
Marathi qualifier -> continue to adapter
```

The preview stops before the provider call. It tests routing, not legal accuracy or translation quality. See the [example selector](src/lib/cache.ts), [change notes](CHANGELOG.md) and [contributor guide](CONTRIBUTING.md).

## Follow a request

```mermaid
flowchart TD
  A[Chat message] --> B[Check request limit]
  B -->|Over limit| C[HTTP 429]
  B -->|Allowed| D[Validate message history]
  D -->|Valid| E{Exact standalone example?}
  E -->|Yes| F[Return answer]
  E -->|No| G[Gemini adapter]
  G -->|Success| F
  G -->|Attempts exhausted| H[Offline template]
```

**Demo limits.** The provider adapter can return a local template when model requests fail. A displayed answer alone does not confirm a live model call. Use fictional examples, avoid confidential details and verify citations against primary sources. The chat route shares only bundled examples. It does not store generated replies in the shared cache. Other requests may send text and attachments to the configured provider. The in-memory rate limiter resets on restart and is local to each instance.

## Test coverage

The offline suite covers [rate limits](checks/rate-limit.test.mjs) and [example selection](checks/examples.test.mjs), including Hindi and Marathi qualifiers, model choice, attachments, punctuation and conversation history. Run `npm test -- --runInBand` after installing dependencies for the separate Jest suite.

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
npm ci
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

- **Legal research prototype** — Gemini integration with an Indian law system prompt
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
