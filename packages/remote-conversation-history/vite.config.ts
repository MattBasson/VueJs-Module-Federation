import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import federation from '@originjs/vite-plugin-federation'

// ─── Module Federation: Remote Configuration ─────────────────────────────────
//
// This app is a REMOTE. It exposes the ConversationHistory component so the
// shell (host) can load it at runtime.
//
// Key configuration:
//   name       — Must match the key used in the shell's `remotes` config
//   filename   — The built file the shell fetches (always remoteEntry.js)
//   exposes    — Maps import paths to local source files
//   shared     — Must mirror the shell's shared config for singleton guarantee

export default defineConfig({
  plugins: [
    vue(),
    federation({
      name: 'remoteConversationHistory',
      filename: 'remoteEntry.js',
      exposes: {
        './ConversationHistory': './src/components/ConversationHistory.vue',
      },
      shared: {
        vue: { singleton: true, requiredVersion: '^3.5.0' },
        pinia: { singleton: true, requiredVersion: '^2.3.0' },
        '@mf-chat/shared': { singleton: true },
      },
    }),
  ],
  server: {
    port: 5001,
    cors: true, // Required: shell fetches remoteEntry.js cross-origin
  },
  preview: {
    port: 5001,
    cors: true,
  },
  build: {
    target: 'esnext',
    minify: false,
  },
})
