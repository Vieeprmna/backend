<template>
  <div class="min-h-screen flex bg-gradient-to-br from-gray-800 via-gray-900 to-gray-950 text-white">
    <!-- Sidebar -->
    <aside class="w-64 bg-white/10 backdrop-blur-xl border-r border-white/10 min-h-screen px-6 py-8 shadow-2xl">
      <h2 class="text-2xl font-bold text-white mb-10">⚙️ Admin Panel</h2>
      <nav class="space-y-4">
        <RouterLink to="/admin/dashboard" class="block px-2 py-2 rounded-md hover:bg-white/10 transition">🏠 Dashboard</RouterLink>
        <RouterLink to="/admin/gallery" class="block px-2 py-2 rounded-md hover:bg-white/10 transition">🖼️ Galeri</RouterLink>
        <RouterLink to="/admin/users" class="block px-2 py-2 rounded-md hover:bg-white/10 transition">👤 Pengguna</RouterLink>
        <RouterLink to="/admin/stats" class="block px-2 py-2 rounded-md hover:bg-white/10 transition">📊 Statistik</RouterLink>
      </nav>
      <button
        @click="logout"
        class="mt-20 w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg transition">
        Logout
      </button>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 p-10 overflow-auto">
      <!-- Header -->
      <div class="flex justify-between items-center mb-10">
        <div>
          <h1 class="text-3xl font-bold">Dashboard</h1>
          <p class="text-gray-400">Selamat datang kembali, Admin.</p>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        <div class="bg-white/10 backdrop-blur-xl p-6 rounded-2xl shadow-inner hover:shadow-xl transition">
          <div class="text-4xl mb-2">🖼️</div>
          <h3 class="text-md text-gray-300">Total Galeri</h3>
          <p class="text-3xl font-semibold text-white">56</p>
        </div>
        <div class="bg-white/10 backdrop-blur-xl p-6 rounded-2xl shadow-inner hover:shadow-xl transition">
          <div class="text-4xl mb-2">👤</div>
          <h3 class="text-md text-gray-300">Pengguna</h3>
          <p class="text-3xl font-semibold text-white">12</p>
        </div>
        <div class="bg-white/10 backdrop-blur-xl p-6 rounded-2xl shadow-inner hover:shadow-xl transition">
          <div class="text-4xl mb-2">📈</div>
          <h3 class="text-md text-gray-300">Statistik</h3>
          <p class="text-3xl font-semibold text-white">+24%</p>
        </div>
      </div>

      <!-- Quick Navigation (Optional) -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <RouterLink
          to="/admin/gallery"
          class="bg-gradient-to-r from-gray-700 to-gray-800 p-6 rounded-xl shadow hover:shadow-2xl transition transform hover:-translate-y-1">
          <div class="text-3xl mb-3">🖼️</div>
          <h3 class="text-lg font-semibold text-white">Kelola Galeri</h3>
        </RouterLink>
        <RouterLink
          to="/admin/users"
          class="bg-gradient-to-r from-gray-700 to-gray-800 p-6 rounded-xl shadow hover:shadow-2xl transition transform hover:-translate-y-1">
          <div class="text-3xl mb-3">👤</div>
          <h3 class="text-lg font-semibold text-white">Kelola Pengguna</h3>
        </RouterLink>
        <RouterLink
          to="/admin/stats"
          class="bg-gradient-to-r from-gray-700 to-gray-800 p-6 rounded-xl shadow hover:shadow-2xl transition transform hover:-translate-y-1">
          <div class="text-3xl mb-3">📊</div>
          <h3 class="text-lg font-semibold text-white">Lihat Statistik</h3>
        </RouterLink>
      </div>
    </main>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const logout = () => {
  // Clear session/localStorage jika ada
  router.push('/login')
}
</script>
