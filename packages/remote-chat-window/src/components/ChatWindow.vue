<template>
  <div class="chat-window" ref="scrollContainer">
    <!-- Empty state when no conversation is selected -->
    <div v-if="!store.activeConversation" class="empty-state">
      <div class="empty-icon">💬</div>
      <p class="empty-title">Select a conversation</p>
      <p class="empty-subtitle">
        Choose a conversation from the sidebar or start a new one.
      </p>
    </div>

    <!-- Active conversation -->
    <template v-else>
      <div class="chat-header">
        <h2 class="chat-title">{{ store.activeConversation.title }}</h2>
        <span class="chat-count">
          {{ store.activeMessages.length }} messages
        </span>
      </div>

      <div class="messages" ref="messagesContainer">
        <div
          v-for="msg in store.activeMessages"
          :key="msg.id"
          class="message"
          :class="[
            `message--${msg.role}`,
            { 'message--streaming': msg.isStreaming },
          ]"
        >
          <div class="message-avatar">
            {{ msg.role === 'user' ? 'You' : 'AI' }}
          </div>
          <div class="message-body">
            <div class="message-role">
              {{ msg.role === 'user' ? 'You' : 'Assistant' }}
            </div>
            <div class="message-content">
              {{ msg.content }}
              <span v-if="msg.isStreaming" class="cursor-blink">|</span>
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'
import { useChatStore } from '@mf-chat/shared'

const store = useChatStore()
const scrollContainer = ref<HTMLElement | null>(null)
const messagesContainer = ref<HTMLElement | null>(null)

// Auto-scroll to bottom when messages change (e.g., during streaming)
watch(
  () => store.activeMessages,
  async () => {
    await nextTick()
    if (scrollContainer.value) {
      scrollContainer.value.scrollTop = scrollContainer.value.scrollHeight
    }
  },
  { deep: true },
)
</script>

<style scoped>
.chat-window {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow-y: auto;
}

/* ─── Empty State ──────────────────────────────────────────────────────────── */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  gap: 8px;
  color: #666;
}

.empty-icon {
  font-size: 3rem;
  margin-bottom: 8px;
}

.empty-title {
  font-size: 1.1rem;
  font-weight: 500;
  color: #888;
}

.empty-subtitle {
  font-size: 0.85rem;
}

/* ─── Chat Header ──────────────────────────────────────────────────────────── */
.chat-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 24px;
  border-bottom: 1px solid #0f3460;
  flex-shrink: 0;
  background: #1a1a2e;
}

.chat-title {
  font-size: 1rem;
  font-weight: 600;
}

.chat-count {
  font-size: 0.75rem;
  color: #666;
}

/* ─── Messages ─────────────────────────────────────────────────────────────── */
.messages {
  flex: 1;
  padding: 16px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.message {
  display: flex;
  gap: 12px;
  max-width: 85%;
}

.message--user {
  align-self: flex-end;
  flex-direction: row-reverse;
}

.message--assistant {
  align-self: flex-start;
}

.message-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.7rem;
  font-weight: 600;
  flex-shrink: 0;
}

.message--user .message-avatar {
  background: #533483;
  color: white;
}

.message--assistant .message-avatar {
  background: #0f3460;
  color: #e0e0e0;
}

.message-body {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.message-role {
  font-size: 0.7rem;
  font-weight: 600;
  color: #888;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.message--user .message-role {
  text-align: right;
}

.message-content {
  background: #16213e;
  padding: 10px 14px;
  border-radius: 12px;
  font-size: 0.9rem;
  line-height: 1.5;
}

.message--user .message-content {
  background: #533483;
  border-bottom-right-radius: 4px;
}

.message--assistant .message-content {
  border-bottom-left-radius: 4px;
}

/* ─── Streaming Cursor ─────────────────────────────────────────────────────── */
.cursor-blink {
  animation: blink 0.8s infinite;
  color: #e0e0e0;
}

@keyframes blink {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0;
  }
}
</style>
