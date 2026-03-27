import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  plugins: [
    vue(),
    federation({
      name: 'remoteChatWindow',
      filename: 'remoteEntry.js',
      exposes: {
        './ChatWindow': './src/components/ChatWindow.vue',
      },
      shared: {
        vue: { singleton: true, requiredVersion: '^3.5.0' },
        pinia: { singleton: true, requiredVersion: '^2.3.0' },
        '@mf-chat/shared': { singleton: true },
      },
    }),
  ],
  server: {
    port: 5002,
    cors: true,
  },
  preview: {
    port: 5002,
    cors: true,
  },
  build: {
    target: 'esnext',
    minify: false,
  },
})
