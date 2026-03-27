<template>
  <div class="app-layout">
    <!-- Header -->
    <header class="app-header">
      <h1 class="app-title">
        AI Chat
        <span class="badge">Module Federation</span>
      </h1>
    </header>

    <div class="app-body">
      <!--
        REMOTE 1: Conversation History Sidebar
        This component is loaded at runtime from http://localhost:5001.
        <Suspense> provides a loading state while the remote is being fetched.
      -->
      <aside class="sidebar">
        <Suspense>
          <template #default>
            <RemoteConversationHistory />
          </template>
          <template #fallback>
            <div class="loading-pane">Loading conversations...</div>
          </template>
        </Suspense>
      </aside>

      <main class="chat-area">
        <!--
          REMOTE 2: Chat Window
          Loaded from http://localhost:5002, displays messages from
          the shared Pinia store.
        -->
        <div class="chat-window-container">
          <Suspense>
            <template #default>
              <RemoteChatWindow />
            </template>
            <template #fallback>
              <div class="loading-pane">Loading chat...</div>
            </template>
          </Suspense>
        </div>

        <!--
          REMOTE 3: Message Composer
          Loaded from http://localhost:5003, sends messages via
          the shared Pinia store's sendMessage action.
        -->
        <footer class="composer-area">
          <Suspense>
            <template #default>
              <RemoteMessageComposer />
            </template>
            <template #fallback>
              <div class="loading-pane">Loading composer...</div>
            </template>
          </Suspense>
        </footer>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { defineAsyncComponent } from 'vue'

// ─── Federated Remote Imports ────────────────────────────────────────────────
//
// These are NOT regular imports. The string paths like
// 'remoteChatWindow/ChatWindow' are resolved at RUNTIME by the Module
// Federation runtime — not at build time. The federation plugin intercepts
// these imports and fetches the remote's remoteEntry.js.
//
// defineAsyncComponent wraps them so Vue's <Suspense> can show fallback
// content while the remote code is being downloaded and initialized.

const RemoteConversationHistory = defineAsyncComponent(
  () => import('remoteConversationHistory/ConversationHistory'),
)

const RemoteChatWindow = defineAsyncComponent(
  () => import('remoteChatWindow/ChatWindow'),
)

const RemoteMessageComposer = defineAsyncComponent(
  () => import('remoteMessageComposer/MessageComposer'),
)
</script>

<style>
/* ─── Reset & Base ─────────────────────────────────────────────────────────── */
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto,
    'Helvetica Neue', Arial, sans-serif;
  background: #1a1a2e;
  color: #e0e0e0;
  height: 100vh;
  overflow: hidden;
}

#app {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

/* ─── Layout ───────────────────────────────────────────────────────────────── */
.app-layout {
  display: flex;
  flex-direction: column;
  height: 100vh;
}

.app-header {
  background: #16213e;
  padding: 12px 24px;
  border-bottom: 1px solid #0f3460;
  flex-shrink: 0;
}

.app-title {
  font-size: 1.2rem;
  font-weight: 600;
  color: #e0e0e0;
  display: flex;
  align-items: center;
  gap: 12px;
}

.badge {
  font-size: 0.65rem;
  font-weight: 500;
  background: #533483;
  color: #e0e0e0;
  padding: 3px 10px;
  border-radius: 12px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.app-body {
  display: flex;
  flex: 1;
  min-height: 0;
}

/* ─── Sidebar ──────────────────────────────────────────────────────────────── */
.sidebar {
  width: 300px;
  background: #16213e;
  border-right: 1px solid #0f3460;
  flex-shrink: 0;
  overflow-y: auto;
}

/* ─── Chat Area ────────────────────────────────────────────────────────────── */
.chat-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.chat-window-container {
  flex: 1;
  overflow-y: auto;
  min-height: 0;
}

.composer-area {
  flex-shrink: 0;
  border-top: 1px solid #0f3460;
  background: #16213e;
}

/* ─── Loading State ────────────────────────────────────────────────────────── */
.loading-pane {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
  color: #888;
  font-size: 0.9rem;
}
</style>
