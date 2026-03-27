// ─── Async Bootstrap (Module Federation Requirement) ─────────────────────────
//
// This file MUST contain only a dynamic import. No static imports of Vue,
// Pinia, or any shared dependency are allowed here.
//
// WHY: Module Federation needs to negotiate shared modules (vue, pinia, etc.)
// before any application code runs. A dynamic import creates an async boundary
// that gives the federation runtime time to resolve shared singletons.
//
// Without this pattern, you'd get duplicate Vue instances and broken reactivity
// across federated modules.

import('./bootstrap')
