<template>
  <div class="standalone-wrapper">
    <div class="standalone-banner">
      Standalone Mode — remote-chat-window (port 5002)
    </div>
    <ChatWindow />
  </div>
</template>

<script setup lang="ts">
import ChatWindow from './components/ChatWindow.vue'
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
