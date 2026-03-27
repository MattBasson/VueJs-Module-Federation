import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  plugins: [
    vue(),
    federation({
      name: 'remoteMessageComposer',
      filename: 'remoteEntry.js',
      exposes: {
        './MessageComposer': './src/components/MessageComposer.vue',
      },
      shared: {
        vue: { singleton: true, requiredVersion: '^3.5.0' },
        pinia: { singleton: true, requiredVersion: '^2.3.0' },
        '@mf-chat/shared': { singleton: true },
      },
    }),
  ],
  server: {
    port: 5003,
    cors: true,
  },
  preview: {
    port: 5003,
    cors: true,
  },
  build: {
    target: 'esnext',
    minify: false,
  },
})
