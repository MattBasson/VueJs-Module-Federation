# Vue 3 Module Federation — AI Chat Client Demo

A complete, runnable example of **Module Federation** with **Vue 3 + Vite**. The application is an AI chat client with conversation history, composed of independently built and deployed micro-frontends.

## What This Demonstrates

This project clearly articulates the core principles of Module Federation through working code:

| Principle | Where to Look |
|---|---|
| **Async Bootstrap Pattern** | Every `src/main.ts` — the critical `import('./bootstrap')` that allows federation to negotiate shared modules |
| **Remote Exposure** | Each remote's `vite.config.ts` — the `exposes` config that makes components available to the shell |
| **Shell Consumption** | `packages/shell/src/App.vue` — `defineAsyncComponent(() => import('remoteName/Component'))` |
| **Shared Singletons** | Every `vite.config.ts` — `shared: { vue: { singleton: true } }` ensuring one Vue/Pinia instance |
| **Shared State Across Remotes** | `packages/shared/src/stores/chat.ts` — Pinia store used by all remotes via singleton |
| **TypeScript Federation Types** | `packages/shell/src/types/remotes.d.ts` — declaring runtime-only module paths |
| **Independent Developability** | Each remote's `src/App.vue` — standalone wrapper for isolated development |

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Shell (Host) :5000                       │
│  ┌──────────────┐  ┌──────────────────────────────────────┐ │
│  │              │  │                                      │ │
│  │ Conversation │  │          Chat Window                 │ │
│  │   History    │  │          (Remote :5002)               │ │
│  │ (Remote      │  │                                      │ │
│  │  :5001)      │  │                                      │ │
│  │              │  ├──────────────────────────────────────┤ │
│  │              │  │     Message Composer                 │ │
│  │              │  │     (Remote :5003)                   │ │
│  └──────────────┘  └──────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                            │
              ┌─────────────┴─────────────┐
              │   Shared Pinia Store       │
              │   (singleton via MF)       │
              │   @mf-chat/shared          │
              └───────────────────────────┘
```

### Packages

| Package | Port | Description |
|---|---|---|
| `packages/shared` | — | TypeScript types + Pinia store. No build step — consumed as source. |
| `packages/shell` | 5000 | Host app. Layout, routing, consumes all remote components. |
| `packages/remote-conversation-history` | 5001 | Sidebar showing conversation list. Exposes `ConversationHistory` component. |
| `packages/remote-chat-window` | 5002 | Main chat area displaying messages. Exposes `ChatWindow` component. |
| `packages/remote-message-composer` | 5003 | Text input and send button. Exposes `MessageComposer` component. |

## Quick Start

```bash
# Install all dependencies (npm workspaces)
npm install

# Build remotes, serve them, and start the shell
npm run start

# Open http://localhost:5000
```

The `start` script:
1. Builds all three remotes (producing `remoteEntry.js` for each)
2. Serves the built remotes with `vite preview` on ports 5001-5003
3. Starts the shell in dev mode on port 5000

## How Module Federation Works Here

### 1. The Async Bootstrap Pattern

Every app's `main.ts` contains only:

```ts
import('./bootstrap')
```

This is **not optional**. Module Federation needs to negotiate shared dependencies (Vue, Pinia) before any application code runs. The dynamic import creates an async boundary that gives the federation runtime time to:
- Discover what versions of shared deps each remote has
- Pick the highest compatible version
- Ensure singleton deps are loaded exactly once

Without this, you'd get **duplicate Vue instances** and **broken reactivity** across federated modules.

### 2. Remote Configuration (Exposing Components)

Each remote's `vite.config.ts` declares what it exposes:

```ts
// packages/remote-chat-window/vite.config.ts
federation({
  name: 'remoteChatWindow',           // Unique name
  filename: 'remoteEntry.js',         // Entry file the shell fetches
  exposes: {
    './ChatWindow': './src/components/ChatWindow.vue',
  },
  shared: {
    vue: { singleton: true },          // Must match shell's config
    pinia: { singleton: true },
    '@mf-chat/shared': { singleton: true },
  },
})
```

### 3. Shell Configuration (Consuming Remotes)

The shell declares where to find each remote's entry:

```ts
// packages/shell/vite.config.ts
federation({
  name: 'shell',
  remotes: {
    remoteChatWindow: 'http://localhost:5002/assets/remoteEntry.js',
    // ...other remotes
  },
  shared: { /* same as remotes */ },
})
```

### 4. Loading Remote Components

In the shell's `App.vue`:

```ts
const RemoteChatWindow = defineAsyncComponent(
  () => import('remoteChatWindow/ChatWindow')
)
```

The string `'remoteChatWindow/ChatWindow'` is resolved at **runtime** — not at build time. The federation runtime fetches `remoteEntry.js`, resolves the component, and hands it to Vue.

### 5. Shared State Across Micro-Frontends

All remotes share state via a Pinia store in `@mf-chat/shared`:

```ts
// In any remote component:
import { useChatStore } from '@mf-chat/shared'
const store = useChatStore()
```

Because `pinia` and `@mf-chat/shared` are both declared as singletons in every app's federation config, there is **one Pinia instance** and **one store instance** across all micro-frontends. When `MessageComposer` calls `store.sendMessage()`, the `ChatWindow` sees the new message reactively — even though they are separate builds running from different servers.

## Development

### Run a Single Remote in Isolation

Each remote can be developed independently:

```bash
npm run dev -w packages/remote-chat-window    # port 5002
npm run dev -w packages/remote-conversation-history  # port 5001
npm run dev -w packages/remote-message-composer      # port 5003
```

In standalone mode, each remote shows a purple banner indicating it's running independently.

### Build Everything

```bash
npm run build          # Build remotes first, then shell
```

### Other Scripts

```bash
npm run build:remotes    # Build only the remotes
npm run preview:remotes  # Serve built remotes
npm run dev:shell        # Start only the shell (remotes must be running)
```

## Key Files to Read

If you're learning Module Federation, read these files in order:

1. **`packages/shell/src/main.ts`** — The async bootstrap pattern (with comments explaining why)
2. **`packages/remote-chat-window/vite.config.ts`** — How a remote exposes components
3. **`packages/shell/vite.config.ts`** — How the shell consumes remotes
4. **`packages/shell/src/App.vue`** — How `defineAsyncComponent` + `<Suspense>` loads remotes
5. **`packages/shared/src/stores/chat.ts`** — The shared Pinia store
6. **`packages/remote-chat-window/src/components/ChatWindow.vue`** — A remote component accessing shared state
7. **`packages/shell/src/types/remotes.d.ts`** — TypeScript declarations for federated imports

## Tech Stack

- **Vue 3** with `<script setup>` and Composition API
- **Vite 5** as the build tool
- **@originjs/vite-plugin-federation** for Module Federation support
- **Pinia** for state management (shared as singleton across micro-frontends)
- **TypeScript** for type safety
- **npm workspaces** for monorepo management

## FAQ

**Q: Why does `main.ts` only have `import('./bootstrap')`?**
A: Module Federation requires an async boundary before any shared dependency is imported. See the [Async Bootstrap Pattern](#1-the-async-bootstrap-pattern) section.

**Q: Why do remotes need to be built before the shell can consume them?**
A: `@originjs/vite-plugin-federation` requires the remote's `remoteEntry.js` to exist as a built artifact. The shell fetches this file at runtime. That's why `npm run start` builds remotes first, then serves them with `vite preview`.

**Q: Can I add a new remote?**
A: Yes! Create a new package under `packages/`, configure its `vite.config.ts` with `exposes`, add the remote URL to the shell's `remotes` config, and add a TypeScript declaration in `remotes.d.ts`.

**Q: How would I connect this to a real AI backend?**
A: Replace the `simulateStreaming` function in `packages/shared/src/stores/chat.ts` with a real API call (e.g., `fetch('/api/chat')`). The component architecture doesn't change — only the store implementation does.

**Q: Can different teams deploy remotes independently?**
A: Yes — that's the point. Each remote is a separate build. In production, you'd host each remote on its own CDN/server and update the shell's remote URLs to point there. No rebuild of the shell needed when a remote updates.
