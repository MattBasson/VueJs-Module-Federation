<template>
  <div class="standalone-wrapper">
    <div class="standalone-banner">
      Standalone Mode — remote-conversation-history (port 5001)
    </div>
    <ConversationHistory />
  </div>
</template>

<script setup lang="ts">
// In standalone mode, this wrapper is rendered.
// In federated mode, only ConversationHistory.vue is loaded by the shell.
import ConversationHistory from './components/ConversationHistory.vue'
</script>

<style>
body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background: #1a1a2e;
  color: #e0e0e0;
  margin: 0;
}
.standalone-wrapper {
  height: 100vh;
  display: flex;
  flex-direction: column;
}
.standalone-banner {
  background: #533483;
  color: white;
  padding: 8px 16px;
  font-size: 0.8rem;
  text-align: center;
  flex-shrink: 0;
}
</style>
