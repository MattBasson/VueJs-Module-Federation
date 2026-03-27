// Standalone entry point for developing this remote in isolation.
// When loaded via Module Federation, this file is NOT used — only the
// exposed component (ConversationHistory.vue) is loaded by the shell.

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'

const app = createApp(App)
app.use(createPinia())
app.mount('#app')
