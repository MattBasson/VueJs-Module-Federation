// ─── Type Declarations for Federated Remote Modules ─────────────────────────
//
// TypeScript cannot resolve Module Federation imports at build time because
// they are fetched at runtime. These declarations tell TypeScript that these
// module paths exist and export Vue components.
//
// Each declaration corresponds to a remote's `exposes` config in its
// vite.config.ts. The module path format is:
//   '{remoteName}/{exposedKey}'

declare module 'remoteConversationHistory/ConversationHistory' {
  import { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}

declare module 'remoteChatWindow/ChatWindow' {
  import { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}

declare module 'remoteMessageComposer/MessageComposer' {
  import { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}
