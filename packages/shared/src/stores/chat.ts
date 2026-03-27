import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Conversation, Message } from '../index'

// ─── Seed Data ───────────────────────────────────────────────────────────────

const SEED_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv-1',
    title: 'Getting started with Vue 3',
    createdAt: Date.now() - 86400000 * 3,
    updatedAt: Date.now() - 86400000 * 2,
    messageCount: 4,
    preview: 'Sure! Vue 3 introduces the Composition API...',
  },
  {
    id: 'conv-2',
    title: 'Module Federation explained',
    createdAt: Date.now() - 86400000 * 2,
    updatedAt: Date.now() - 86400000,
    messageCount: 2,
    preview: 'Module Federation allows multiple builds to form a single app...',
  },
  {
    id: 'conv-3',
    title: 'TypeScript best practices',
    createdAt: Date.now() - 86400000,
    updatedAt: Date.now() - 3600000,
    messageCount: 6,
    preview: 'Always prefer interfaces over type aliases for object shapes...',
  },
]

const SEED_MESSAGES: Record<string, Message[]> = {
  'conv-1': [
    {
      id: 'm1-1',
      conversationId: 'conv-1',
      role: 'user',
      content: 'Can you explain the Vue 3 Composition API?',
      timestamp: Date.now() - 86400000 * 3,
    },
    {
      id: 'm1-2',
      conversationId: 'conv-1',
      role: 'assistant',
      content:
        'Sure! Vue 3 introduces the Composition API as an alternative to the Options API. It lets you organize component logic by feature rather than by option type (data, methods, computed, etc.). The key building blocks are ref(), reactive(), computed(), and watch(). You use them inside a setup() function or <script setup>.',
      timestamp: Date.now() - 86400000 * 3 + 1000,
    },
    {
      id: 'm1-3',
      conversationId: 'conv-1',
      role: 'user',
      content: 'What are the advantages over the Options API?',
      timestamp: Date.now() - 86400000 * 2,
    },
    {
      id: 'm1-4',
      conversationId: 'conv-1',
      role: 'assistant',
      content:
        'The main advantages are: 1) Better code organization — related logic stays together. 2) Better TypeScript support — types flow naturally. 3) Better reusability — composables replace mixins. 4) Smaller bundle — tree-shakeable APIs.',
      timestamp: Date.now() - 86400000 * 2 + 1000,
    },
  ],
  'conv-2': [
    {
      id: 'm2-1',
      conversationId: 'conv-2',
      role: 'user',
      content: 'What is Module Federation?',
      timestamp: Date.now() - 86400000 * 2,
    },
    {
      id: 'm2-2',
      conversationId: 'conv-2',
      role: 'assistant',
      content:
        'Module Federation allows multiple independently built JavaScript applications to share code at runtime. A "host" app can dynamically load components from "remote" apps. Shared dependencies like Vue or React are loaded once and reused, preventing duplication. It enables micro-frontend architectures where teams can deploy independently.',
      timestamp: Date.now() - 86400000 * 2 + 1000,
    },
  ],
  'conv-3': [
    {
      id: 'm3-1',
      conversationId: 'conv-3',
      role: 'user',
      content: 'What are some TypeScript best practices?',
      timestamp: Date.now() - 86400000,
    },
    {
      id: 'm3-2',
      conversationId: 'conv-3',
      role: 'assistant',
      content:
        'Here are key TypeScript best practices: 1) Use strict mode. 2) Prefer interfaces for object shapes. 3) Use union types over enums when possible. 4) Leverage type inference — don\'t over-annotate. 5) Use generics for reusable utilities. 6) Avoid the `any` type — use `unknown` instead.',
      timestamp: Date.now() - 86400000 + 1000,
    },
    {
      id: 'm3-3',
      conversationId: 'conv-3',
      role: 'user',
      content: 'Can you elaborate on why interfaces over type aliases?',
      timestamp: Date.now() - 3600000 * 2,
    },
    {
      id: 'm3-4',
      conversationId: 'conv-3',
      role: 'assistant',
      content:
        'Interfaces are preferred for object shapes because: 1) They support declaration merging — useful for extending library types. 2) They produce cleaner error messages. 3) They are more performant for the compiler on large codebases. Use type aliases for unions, intersections, and utility types.',
      timestamp: Date.now() - 3600000 * 2 + 1000,
    },
    {
      id: 'm3-5',
      conversationId: 'conv-3',
      role: 'user',
      content: 'What about using generics effectively?',
      timestamp: Date.now() - 3600000,
    },
    {
      id: 'm3-6',
      conversationId: 'conv-3',
      role: 'assistant',
      content:
        'Generics are powerful when used correctly: 1) Use constraints with `extends` to limit accepted types. 2) Give type parameters meaningful names (T for type, K for key, V for value). 3) Don\'t add generics until you actually need flexibility. 4) Use default type parameters for convenience.',
      timestamp: Date.now() - 3600000 + 1000,
    },
  ],
}

// ─── Mock AI Responses ───────────────────────────────────────────────────────

const MOCK_RESPONSES = [
  "That's a great question! Let me break it down for you. The key thing to understand is that this concept builds on fundamental principles of software architecture. When you think about it from first principles, the answer becomes quite clear.",
  "I'd be happy to help with that. Based on my understanding, there are several approaches you could take. The most common approach is to start with the basics and build up from there, iterating as you learn more about the problem space.",
  "Interesting topic! There are multiple perspectives to consider here. From a practical standpoint, the most important thing is to choose an approach that fits your specific use case and team's expertise.",
  "Great question! This is something that comes up frequently. The short answer is that it depends on your requirements, but here's a general framework you can use to think about it systematically.",
  "Let me think about that for a moment. The answer involves understanding how different pieces work together. At a high level, the architecture consists of several layers, each with its own responsibility.",
]

// ─── Store ───────────────────────────────────────────────────────────────────

export const useChatStore = defineStore('chat', () => {
  const conversations = ref<Conversation[]>([...SEED_CONVERSATIONS])
  const activeConversationId = ref<string | null>('conv-1')
  const messages = ref<Record<string, Message[]>>(
    JSON.parse(JSON.stringify(SEED_MESSAGES)),
  )
  const isLoading = ref(false)

  // Getters
  const activeConversation = computed(() =>
    conversations.value.find((c) => c.id === activeConversationId.value) ?? null,
  )

  const activeMessages = computed(() =>
    activeConversationId.value
      ? (messages.value[activeConversationId.value] ?? [])
      : [],
  )

  const sortedConversations = computed(() =>
    [...conversations.value].sort((a, b) => b.updatedAt - a.updatedAt),
  )

  // Actions
  function selectConversation(id: string) {
    activeConversationId.value = id
  }

  function createConversation() {
    const id = `conv-${Date.now()}`
    const newConv: Conversation = {
      id,
      title: 'New Conversation',
      createdAt: Date.now(),
      updatedAt: Date.now(),
      messageCount: 0,
      preview: 'Start a new conversation...',
    }
    conversations.value.unshift(newConv)
    messages.value[id] = []
    activeConversationId.value = id
  }

  async function sendMessage(content: string) {
    if (!activeConversationId.value) return
    const convId = activeConversationId.value

    // Add user message
    const userMsg: Message = {
      id: `msg-${Date.now()}-user`,
      conversationId: convId,
      role: 'user',
      content,
      timestamp: Date.now(),
    }

    if (!messages.value[convId]) messages.value[convId] = []
    messages.value[convId].push(userMsg)

    // Update conversation metadata
    const conv = conversations.value.find((c) => c.id === convId)
    if (conv) {
      conv.messageCount++
      conv.updatedAt = Date.now()
      conv.preview = content.slice(0, 60) + (content.length > 60 ? '...' : '')
      if (conv.title === 'New Conversation') {
        conv.title = content.slice(0, 40) + (content.length > 40 ? '...' : '')
      }
    }

    // Simulate AI response with streaming
    isLoading.value = true
    const aiMsg: Message = {
      id: `msg-${Date.now()}-ai`,
      conversationId: convId,
      role: 'assistant',
      content: '',
      timestamp: Date.now(),
      isStreaming: true,
    }
    messages.value[convId].push(aiMsg)

    const mockText =
      MOCK_RESPONSES[Math.floor(Math.random() * MOCK_RESPONSES.length)]
    await simulateStreaming(aiMsg.id, convId, mockText)
    isLoading.value = false
  }

  async function simulateStreaming(
    msgId: string,
    convId: string,
    text: string,
  ) {
    const words = text.split(' ')
    for (const word of words) {
      await new Promise((r) => setTimeout(r, 50))
      const msg = messages.value[convId]?.find((m) => m.id === msgId)
      if (msg) {
        msg.content += (msg.content ? ' ' : '') + word
      }
    }
    const msg = messages.value[convId]?.find((m) => m.id === msgId)
    if (msg) {
      msg.isStreaming = false
      const conv = conversations.value.find((c) => c.id === convId)
      if (conv) {
        conv.messageCount++
        conv.updatedAt = Date.now()
        conv.preview =
          msg.content.slice(0, 60) + (msg.content.length > 60 ? '...' : '')
      }
    }
  }

  return {
    conversations,
    activeConversationId,
    messages,
    isLoading,
    activeConversation,
    activeMessages,
    sortedConversations,
    selectConversation,
    createConversation,
    sendMessage,
  }
})
