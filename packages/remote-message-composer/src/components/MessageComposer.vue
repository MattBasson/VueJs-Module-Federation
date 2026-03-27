<template>
  <div class="message-composer">
    <textarea
      ref="inputRef"
      v-model="input"
      class="composer-input"
      placeholder="Type a message... (Enter to send, Shift+Enter for newline)"
      :disabled="store.isLoading"
      rows="3"
      @keydown.enter.exact.prevent="handleSend"
    />
    <button
      class="composer-send"
      :disabled="!canSend"
      @click="handleSend"
    >
      {{ store.isLoading ? 'Thinking...' : 'Send' }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useChatStore } from '@mf-chat/shared'

const store = useChatStore()
const input = ref('')
const inputRef = ref<HTMLTextAreaElement | null>(null)

const canSend = computed(
  () =>
    input.value.trim().length > 0 &&
    !store.isLoading &&
    !!store.activeConversationId,
)

async function handleSend() {
  if (!canSend.value) return
  const content = input.value.trim()
  input.value = ''
  await store.sendMessage(content)
  inputRef.value?.focus()
}
</script>

<style scoped>
.message-composer {
  display: flex;
  gap: 12px;
  padding: 16px 24px;
  align-items: flex-end;
}

.composer-input {
  flex: 1;
  background: #1a1a2e;
  border: 1px solid #0f3460;
  border-radius: 12px;
  padding: 12px 16px;
  color: #e0e0e0;
  font-family: inherit;
  font-size: 0.9rem;
  line-height: 1.4;
  resize: none;
  outline: none;
  transition: border-color 0.2s;
}

.composer-input:focus {
  border-color: #533483;
}

.composer-input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.composer-input::placeholder {
  color: #555;
}

.composer-send {
  background: #533483;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 12px;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 500;
  white-space: nowrap;
  transition: background 0.2s;
}

.composer-send:hover:not(:disabled) {
  background: #6a42a0;
}

.composer-send:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
</style>
