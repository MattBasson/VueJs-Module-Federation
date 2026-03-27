import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import federation from '@originjs/vite-plugin-federation'

// ─── Module Federation: Shell (Host) Configuration ───────────────────────────
//
// The shell is the HOST application. It consumes components from remote apps
// by fetching their built `remoteEntry.js` at runtime. Each key in `remotes`
// maps to a remote name used in dynamic imports:
//
//   import('remoteChatWindow/ChatWindow')
//          ^^^^^^^^^^^^^^^^^ ^^^^^^^^^^^
//          remote name        exposed key
//
// The `shared` config ensures Vue, Pinia, and our shared package are loaded
// once (singleton) and reused by all federated modules — preventing duplicate
// Vue instances and ensuring one reactive store.

export default defineConfig({
  plugins: [
    vue(),
    federation({
      name: 'shell',
      remotes: {
        remoteConversationHistory:
          'http://localhost:5001/assets/remoteEntry.js',
        remoteChatWindow: 'http://localhost:5002/assets/remoteEntry.js',
        remoteMessageComposer: 'http://localhost:5003/assets/remoteEntry.js',
      },
      shared: {
        vue: { singleton: true, requiredVersion: '^3.5.0' },
        pinia: { singleton: true, requiredVersion: '^2.3.0' },
        '@mf-chat/shared': { singleton: true },
      },
    }),
  ],
  server: {
    port: 5000,
  },
  build: {
    target: 'esnext',
    minify: false,
  },
})
