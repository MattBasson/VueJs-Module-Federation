<template>
  <div class="conversation-history">
    <div class="conv-header">
      <h2 class="conv-heading">Conversations</h2>
      <button class="btn-new" @click="store.createConversation()">
        + New
      </button>
    </div>

    <ul class="conv-list">
      <li
        v-for="conv in store.sortedConversations"
        :key="conv.id"
        class="conv-item"
        :class="{ active: conv.id === store.activeConversationId }"
        @click="store.selectConversation(conv.id)"
      >
        <span class="conv-title">{{ conv.title }}</span>
        <span class="conv-preview">{{ conv.preview }}</span>
        <span class="conv-meta">
          {{ conv.messageCount }} messages &middot; {{ formatTime(conv.updatedAt) }}
        </span>
      </li>
    </ul>

    <div v-if="store.conversations.length === 0" class="conv-empty">
      No conversations yet. Click "+ New" to start one.
    </div>
  </div>
</template>

<script setup lang="ts">
// ─── Shared Store Access ─────────────────────────────────────────────────────
//
// This component imports useChatStore from @mf-chat/shared. Because both Vue
// and Pinia are declared as singletons in the Module Federation shared config,
// this store instance is the SAME one used by the shell and other remotes.
// Changes made here (e.g., selectConversation) are instantly reactive in the
// ChatWindow and MessageComposer remotes.

import { useChatStore } from '@mf-chat/shared'

const store = useChatStore()

function formatTime(ts: number): string {
  const diff = Date.now() - ts
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)

  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes}m ago`
  if (hours < 24) return `${hours}h ago`
  return `${days}d ago`
}
</script>

<style scoped>
.conversation-history {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.conv-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  border-bottom: 1px solid #0f3460;
}

.conv-heading {
  font-size: 0.95rem;
  font-weight: 600;
  color: #e0e0e0;
}

.btn-new {
  background: #533483;
  color: white;
  border: none;
  padding: 6px 14px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.8rem;
  font-weight: 500;
  transition: background 0.2s;
}

.btn-new:hover {
  background: #6a42a0;
}

.conv-list {
  list-style: none;
  overflow-y: auto;
  flex: 1;
}

.conv-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px 16px;
  cursor: pointer;
  border-bottom: 1px solid rgba(15, 52, 96, 0.5);
  transition: background 0.15s;
}

.conv-item:hover {
  background: rgba(83, 52, 131, 0.2);
}

.conv-item.active {
  background: rgba(83, 52, 131, 0.35);
  border-left: 3px solid #533483;
}

.conv-title {
  font-size: 0.9rem;
  font-weight: 500;
  color: #e0e0e0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.conv-preview {
  font-size: 0.78rem;
  color: #888;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.conv-meta {
  font-size: 0.7rem;
  color: #666;
}

.conv-empty {
  padding: 24px 16px;
  text-align: center;
  color: #666;
  font-size: 0.85rem;
}
</style>
