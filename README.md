# Direktori User — Vue 3 + Tailwind + MockAPI

Aplikasi manajemen data user sederhana: menampilkan daftar user dari API dan
menyediakan form untuk menambahkan user baru.

## Fitur

- **Setup Vue 3** dengan Vite, Vue Router, dan Tailwind CSS
- **MockAPI** sebagai backend (GET & POST)
- **Halaman Daftar User** (`/`) — mengambil data dari API, dengan pencarian,
  state loading (skeleton), state error, dan state kosong
- **Halaman Tambah User** (`/add`) — form dengan validasi nama & email,
  pratinjau avatar, serta redirect ke daftar setelah berhasil disimpan
- **Tampilan responsif** — mobile, tablet, dan desktop

## 1. Persiapan MockAPI

1. Buka [mockapi.io](https://mockapi.io) dan buat project baru.
2. Di dalam project, buat resource baru bernama `users` dengan skema field:
   - `name` (string)
   - `email` (string)
   - `avatar` (string)
3. Salin base URL project kamu, contohnya:
   ```
   https://664f1a2b1234567890abcdef.mockapi.io/api/users
   ```

## 2. Hubungkan ke project

Buka file `src/config.js` dan ganti nilai `API_URL` dengan URL MockAPI kamu:

```js
export const API_URL = 'https://<project-id>.mockapi.io/api/users'
```

File ini dipakai bersama oleh halaman Daftar User dan Tambah User, jadi
cukup diubah di satu tempat saja.

## 3. Install & jalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:5173` di browser.

Untuk build versi produksi:

```bash
npm run build
npm run preview
```

## Struktur project

```
src/
├─ assets/main.css        # Tailwind directives + style dasar
├─ components/Layout.vue  # Navbar & shell halaman
├─ config.js               # URL endpoint MockAPI
├─ router/index.js         # Definisi route (/ dan /add)
├─ views/
│  ├─ UserList.vue         # Halaman daftar user
│  └─ AddUser.vue          # Halaman form tambah user
├─ App.vue
└─ main.js
```

## Catatan

- Jika field `avatar` dikosongkan saat menambah user, sistem otomatis
  membuat avatar inisial (via DiceBear) berdasarkan nama.
- Warna, tipografi, dan komponen sudah disesuaikan dengan tema custom
  (`ink`, `signal`, `clay`) di `tailwind.config.js`, bukan warna default
  Tailwind, agar tampilan tidak generik.
