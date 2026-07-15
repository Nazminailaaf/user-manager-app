<template>
  <Layout>
    <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
      <div>
        <p
          class="font-display text-xs font-semibold tracking-[0.2em] text-signal-600 uppercase mb-1"
        >
          Data pengguna
        </p>
        <h1 class="font-display text-2xl sm:text-3xl font-semibold text-ink-900 tracking-tight">
          Daftar User
        </h1>
        <p class="text-sm text-ink-400 mt-1">
          {{ loading ? 'Memuat data…' : `${users.length} pengguna terdaftar` }}
        </p>
      </div>

      <div class="flex items-center gap-3">
        <div class="relative flex-1 sm:flex-none">
          <input
            v-model="query"
            type="text"
            placeholder="Cari nama atau email…"
            class="w-full sm:w-64 rounded-lg border border-ink-200 bg-white pl-9 pr-3 py-2 text-sm text-ink-800 placeholder:text-ink-300 focus:outline-none focus:ring-2 focus:ring-signal-500/40 focus:border-signal-500 transition"
          />
          <svg
            class="absolute left-3 top-2.5 w-4 h-4 text-ink-300"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z"
            />
          </svg>
        </div>
        <RouterLink
          to="/add"
          class="shrink-0 inline-flex items-center gap-1.5 rounded-lg bg-ink-900 text-white text-sm font-medium px-4 py-2 hover:bg-signal-600 transition-colors"
        >
          <svg
            class="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Tambah User
        </RouterLink>
      </div>
    </div>

    <!-- Loading state (SUDAH DISESUAIKAN DENGAN MODUL LANGKAH 4) -->
    <div v-if="loading">
      <!-- Teks loading sesuai modul image_d07d67.png -->
      <div class="text-center text-gray-500 py-4">Memuat data pengguna...</div>

      <!-- Efek animasi skeleton tambahan milikmu biar tambah keren -->
      <ul
        class="divide-y divide-ink-200 rounded-xl border border-ink-200 bg-white overflow-hidden mt-2"
      >
        <li v-for="n in 5" :key="n" class="flex items-center gap-4 px-4 sm:px-5 py-4 animate-pulse">
          <div class="w-10 h-10 rounded-full bg-ink-100 shrink-0" />
          <div class="flex-1 space-y-2">
            <div class="h-3 w-1/3 rounded bg-ink-100" />
            <div class="h-2.5 w-1/2 rounded bg-ink-100" />
          </div>
        </li>
      </ul>
    </div>

    <!-- Error state -->
    <div v-else-if="error" class="rounded-xl border border-red-200 bg-red-50 px-5 py-8 text-center">
      <p class="font-display font-semibold text-red-700">Gagal memuat data</p>
      <p class="text-sm text-red-600 mt-1">{{ error }}</p>
      <button
        @click="fetchUsers"
        class="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-red-600 text-white text-sm font-medium px-4 py-2 hover:bg-red-700 transition-colors"
      >
        Coba lagi
      </button>
    </div>

    <!-- Empty state -->
    <div
      v-else-if="filteredUsers.length === 0"
      class="rounded-xl border border-dashed border-ink-200 bg-white px-5 py-14 text-center"
    >
      <p class="font-display font-semibold text-ink-700">
        {{ query ? 'Tidak ada hasil yang cocok' : 'Belum ada user' }}
      </p>
      <p class="text-sm text-ink-400 mt-1">
        {{
          query
            ? `Coba kata kunci lain selain "${query}".`
            : 'Tambahkan user pertama untuk mulai mengisi direktori.'
        }}
      </p>
      <RouterLink
        v-if="!query"
        to="/add"
        class="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-ink-900 text-white text-sm font-medium px-4 py-2 hover:bg-signal-600 transition-colors"
      >
        Tambah User Pertama
      </RouterLink>
    </div>

    <!-- Data list -->
    <div v-else class="w-full overflow-x-auto rounded-xl border border-ink-200 bg-white">
      <table class="table-auto w-full border border-collapse text-sm">
        <thead class="bg-gray-200">
          <tr>
            <th class="px-4 py-2 border">Avatar</th>
            <th class="px-4 py-2 border">Nama</th>
            <th class="px-4 py-2 border">Email</th>
            <th class="px-4 py-2 border">Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in filteredUsers" :key="user.id" class="hover:bg-gray-50 transition">
            <td class="px-4 py-2 border text-center">
              <img
                :src="user.avatar || fallbackAvatar(user)"
                :alt="user.name"
                class="w-10 h-10 rounded-full mx-auto object-cover bg-ink-100 ring-1 ring-ink-200"
                @error="onImgError"
              />
            </td>
            <td class="px-4 py-2 border">{{ user.name }}</td>
            <td class="px-4 py-2 border">{{ user.email }}</td>
            <td class="px-4 py-2 border text-center space-x-2">
              <button @click="editUser(user.id)" class="text-blue-600 hover:underline">Edit</button>
              <button @click="deleteUser(user.id)" class="text-red-600 hover:underline">
                Hapus
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </Layout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import Layout from '../components/Layout.vue'
import { API_URL } from '../config'

const router = useRouter()
const users = ref([])

// 1. Inisialisasi variabel loading bernilai true sesuai modul image_d07d67.png
const loading = ref(true)
const error = ref('')
const query = ref('')

const filteredUsers = computed(() => {
  if (!query.value.trim()) return users.value
  const q = query.value.trim().toLowerCase()
  return users.value.filter(
    (u) => u.name?.toLowerCase().includes(q) || u.email?.toLowerCase().includes(q),
  )
})

function fallbackAvatar(user) {
  const seed = encodeURIComponent(user.name || user.email || 'user')
  return `https://api.dicebear.com/7.x/initials/svg?seed=${seed}`
}

function onImgError(e) {
  e.target.src = fallbackAvatar({ name: e.target.alt })
}

// 2. Di dalam fungsi fetch, state loading dikelola otomatis
async function fetchUsers() {
  loading.value = true
  error.value = ''
  try {
    const res = await fetch(API_URL)
    if (!res.ok) throw new Error(`Server merespons dengan status ${res.status}`)
    users.value = await res.json()
  } catch (err) {
    error.value = err.message || 'Terjadi kesalahan saat mengambil data.'
  } finally {
    // loading dimatikan setelah proses fetch selesai, mirip instruksi modul loading.value = false
    loading.value = false
  }
}

const editUser = (id) => {
  router.push(`/edit/${id}`)
}

const deleteUser = async (id) => {
  if (confirm('Yakin ingin menghapus user ini?')) {
    await fetch(`https://672728e2270bd045e571e21b.mockapi.io/users/${id}`, {
      method: 'DELETE',
    })
    users.value = users.value.filter((u) => u.id !== id)
  }
}

onMounted(fetchUsers)
</script>
