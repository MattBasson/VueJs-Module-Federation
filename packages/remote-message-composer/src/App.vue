<template>
  <div class="standalone-wrapper">
    <div class="standalone-banner">
      Standalone Mode — remote-message-composer (port 5003)
    </div>
    <div class="standalone-body">
      <p class="standalone-info">
        Messages will be added to the shared store.
        In federated mode, they appear in the ChatWindow remote.
      </p>
      <MessageComposer />
    </div>
  </div>
</template>

<script setup lang="ts">
import MessageComposer from './components/MessageComposer.vue'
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
.standalone-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 24px;
}
.standalone-info {
  text-align: center;
  color: #666;
  font-size: 0.85rem;
  margin-bottom: 16px;
}
</style>
