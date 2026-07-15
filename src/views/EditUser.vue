<template>
  <Layout>
    <div class="max-w-xl">
      <p class="font-display text-xs font-semibold tracking-[0.2em] text-signal-600 uppercase mb-1">
        Data pengguna
      </p>
      <h1 class="font-display text-2xl sm:text-3xl font-semibold text-ink-900 tracking-tight">
        Edit User
      </h1>
      <p class="text-sm text-ink-400 mt-1 mb-8">
        Perbarui data di bawah untuk mengubah informasi pengguna di direktori.
      </p>

      <!-- Menampilkan status loading saat mengambil data lama -->
      <div
        v-if="loadingData"
        class="text-center py-8 rounded-xl border border-ink-200 bg-white text-ink-500 text-sm animate-pulse"
      >
        Memuat data pengguna…
      </div>

      <!-- Menampilkan pesan jika data gagal diambil -->
      <div
        v-else-if="fetchError"
        class="rounded-xl border border-red-200 bg-red-50 px-5 py-6 text-center"
      >
        <p class="font-display font-semibold text-red-700">Gagal mengambil data</p>
        <p class="text-sm text-red-600 mt-1">{{ fetchError }}</p>
        <RouterLink
          to="/"
          class="mt-4 inline-flex items-center rounded-lg bg-red-600 text-white text-sm font-medium px-4 py-2 hover:bg-red-700 transition-colors"
        >
          Kembali ke Daftar
        </RouterLink>
      </div>

      <form
        v-else
        @submit.prevent="submitUser"
        class="space-y-5 rounded-xl border border-ink-200 bg-white p-5 sm:p-6"
        novalidate
      >
        <div>
          <label for="name" class="block text-sm font-medium text-ink-700 mb-1.5">
            Nama <span class="text-clay">*</span>
          </label>
          <input
            id="name"
            v-model.trim="form.name"
            type="text"
            placeholder="Nama lengkap"
            class="w-full rounded-lg border px-3 py-2.5 text-sm text-ink-800 placeholder:text-ink-300 focus:outline-none focus:ring-2 transition"
            :class="
              errors.name
                ? 'border-red-300 focus:ring-red-500/30 focus:border-red-500'
                : 'border-ink-200 focus:ring-signal-500/40 focus:border-signal-500'
            "
          />
          <p v-if="errors.name" class="text-xs text-red-600 mt-1">{{ errors.name }}</p>
        </div>

        <div>
          <label for="email" class="block text-sm font-medium text-ink-700 mb-1.5">
            Email <span class="text-clay">*</span>
          </label>
          <input
            id="email"
            v-model.trim="form.email"
            type="email"
            placeholder="nama@contoh.com"
            class="w-full rounded-lg border px-3 py-2.5 text-sm text-ink-800 placeholder:text-ink-300 focus:outline-none focus:ring-2 transition"
            :class="
              errors.email
                ? 'border-red-300 focus:ring-red-500/30 focus:border-red-500'
                : 'border-ink-200 focus:ring-signal-500/40 focus:border-signal-500'
            "
          />
          <p v-if="errors.email" class="text-xs text-red-600 mt-1">{{ errors.email }}</p>
        </div>

        <div>
          <label for="avatar" class="block text-sm font-medium text-ink-700 mb-1.5">
            Avatar (URL)
          </label>
          <input
            id="avatar"
            v-model.trim="form.avatar"
            type="text"
            placeholder="https://…"
            class="w-full rounded-lg border border-ink-200 px-3 py-2.5 text-sm text-ink-800 placeholder:text-ink-300 focus:outline-none focus:ring-2 focus:ring-signal-500/40 focus:border-signal-500 transition"
          />
          <p class="text-xs text-ink-400 mt-1">
            Kosongkan jika tidak punya, avatar akan dibuat otomatis dari nama.
          </p>
        </div>

        <!-- Preview -->
        <div class="flex items-center gap-3 rounded-lg bg-ink-50 border border-ink-100 px-3 py-2.5">
          <img
            :src="form.avatar || previewFallback"
            alt="Pratinjau avatar"
            class="w-10 h-10 rounded-full object-cover bg-white ring-1 ring-ink-200"
            @error="onPreviewError"
          />
          <div class="min-w-0">
            <p class="text-sm font-medium text-ink-800 truncate">
              {{ form.name || 'Nama pengguna' }}
            </p>
            <p class="text-xs text-ink-400 truncate">{{ form.email || 'email@contoh.com' }}</p>
          </div>
        </div>

        <p
          v-if="submitError"
          class="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2"
        >
          {{ submitError }}
        </p>

        <div class="flex items-center gap-3 pt-1">
          <button
            type="submit"
            :disabled="submitting"
            class="inline-flex items-center gap-2 rounded-lg bg-ink-900 text-white text-sm font-medium px-5 py-2.5 hover:bg-signal-600 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <svg v-if="submitting" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle
                class="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-width="4"
              />
              <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              />
            </svg>
            {{ submitting ? 'Memperbarui…' : 'Update' }}
          </button>
          <RouterLink
            to="/"
            class="text-sm font-medium text-ink-500 hover:text-ink-900 transition-colors px-3 py-2.5"
          >
            Batal
          </RouterLink>
        </div>
      </form>
    </div>
  </Layout>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { RouterLink, useRouter, useRoute } from 'vue-router'
import Layout from '../components/Layout.vue'
import { API_URL } from '../config'

const router = useRouter()
const route = useRoute() // Digunakan untuk mengambil ID user dari URL router

const form = reactive({
  name: '',
  email: '',
  avatar: '',
})

const errors = reactive({ name: '', email: '' })
const loadingData = ref(true)
const fetchError = ref('')
const submitting = ref(false)
const submitError = ref('')

const previewFallback = computed(() => {
  const seed = encodeURIComponent(form.name || form.email || 'user')
  return `https://api.dicebear.com/7.x/initials/svg?seed=${seed}`
})

function onPreviewError(e) {
  e.target.src = previewFallback.value
}

// 1. Ambil data user lama saat halaman Edit pertama kali dimuat
async function loadUserData() {
  loadingData.value = true
  fetchError.value = ''
  try {
    const res = await fetch(`${API_URL}/${route.params.id}`)
    if (!res.ok) throw new Error(`Gagal mengambil data user (Status: ${res.status})`)

    const data = await res.json()
    form.name = data.name
    form.email = data.email
    form.avatar = data.avatar
  } catch (err) {
    fetchError.value = err.message || 'Terjadi kesalahan saat memuat data.'
  } finally {
    loadingData.value = false
  }
}

function validate() {
  errors.name = form.name ? '' : 'Nama wajib diisi.'
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  errors.email = !form.email
    ? 'Email wajib diisi.'
    : !emailPattern.test(form.email)
      ? 'Format email tidak valid.'
      : ''
  return !errors.name && !errors.email
}

// 2. Kirim data yang diubah menggunakan method PUT
async function submitUser() {
  submitError.value = ''
  if (!validate()) return

  submitting.value = true
  try {
    const res = await fetch(`${API_URL}/${route.params.id}`, {
      method: 'PUT', // Menggunakan PUT untuk memperbarui data
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        avatar: form.avatar || previewFallback.value,
      }),
    })
    if (!res.ok) throw new Error(`Server merespons dengan status ${res.status}`)

    router.push('/')
  } catch (err) {
    submitError.value = err.message || 'Gagal memperbarui data. Silakan coba lagi.'
  } finally {
    submitting.value = false
  }
}

onMounted(loadUserData)
</script>
