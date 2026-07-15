<template>
  <div class="min-h-screen flex flex-col bg-gray-50">
    <header class="border-b border-ink-200 bg-white/80 backdrop-blur sticky top-0 z-10">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <RouterLink to="/" class="flex items-center gap-2.5 group">
          <span
            class="w-8 h-8 rounded-md bg-ink-900 text-white grid place-items-center font-display font-semibold text-sm group-hover:bg-signal-600 transition-colors"
          >
            UD
          </span>
          <span class="font-display font-semibold text-ink-900 tracking-tight">User Manager</span>
        </RouterLink>

        <nav class="flex items-center gap-1">
          <RouterLink
            to="/"
            class="px-3 py-1.5 rounded-full text-sm font-medium transition-colors"
            :class="
              isActive('/')
                ? 'bg-ink-900 text-white'
                : 'text-ink-500 hover:text-ink-900 hover:bg-ink-100'
            "
          >
            Home
          </RouterLink>
          <RouterLink
            to="/add"
            class="px-3 py-1.5 rounded-full text-sm font-medium transition-colors"
            :class="
              isActive('/add')
                ? 'bg-ink-900 text-white'
                : 'text-ink-500 hover:text-ink-900 hover:bg-ink-100'
            "
          >
            Tambah User
          </RouterLink>
        </nav>
      </div>
    </header>

    <main class="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 py-8 sm:py-10">
      <div class="bg-white p-6 rounded-lg border border-ink-200 shadow-sm">
        <slot />
      </div>
    </main>

    <footer class="border-t border-ink-200 py-5 bg-white">
      <p class="max-w-5xl mx-auto px-4 sm:px-6 text-xs text-ink-400">
        Dibangun dengan Vue 3 &middot; Tailwind CSS &middot; MockAPI
      </p>
    </footer>
  </div>
</template>

<script setup>
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()
const isActive = (path) => route.path === path
</script>
