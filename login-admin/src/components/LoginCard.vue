<template>
  <div class="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br">
    <div
      class="bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-2xl p-8 w-full max-w-sm animate-fade-slide ring-1 ring-white/10"
    >
      <h2 class="text-3xl font-bold text-white mb-6 text-center tracking-wide">
        Admin Login
      </h2>
      <form @submit.prevent="handleLogin" class="space-y-4">
        <div>
          <label class="block text-sm text-gray-200 mb-1">Email</label>
          <input
            v-model="form.email"
            type="email"
            placeholder="admin@example.com"
            class="w-full px-4 py-2 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/30 bg-white/20 text-white placeholder-gray-300"
            required
          />
        </div>
        <div>
          <label class="block text-sm text-gray-200 mb-1">Password</label>
          <input
            v-model="form.password"
            type="password"
            placeholder="********"
            class="w-full px-4 py-2 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/30 bg-white/20 text-white placeholder-gray-300"
            required
          />
        </div>
        <button
          type="submit"
          class="w-full bg-white/20 hover:bg-white/30 text-white font-semibold py-2 rounded-lg transition-all duration-300 backdrop-blur-md"
        >
          Login
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import axios from 'axios'
import { useRouter } from 'vue-router'
import DashboardView from '@/views/DashboardView.vue'

const login = useRouter()

const dshborad = () => {
    login.push('/dashboard')
}




const form = reactive({
  email: '',
  password: ''
})

const handleLogin = async () => {
  try {
    const res = await axios.post('http://localhost:3000/api/auth/login', form)
    dshborad() // Sukses
  } catch (err) {
    alert(err.response?.data?.error || 'Login gagal')
  }
}
</script>


<style scoped>
@keyframes fade-slide {
  0% {
    opacity: 0;
    transform: translateY(25px) scale(0.95);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
.animate-fade-slide {
  animation: fade-slide 0.6s ease-out;
}
</style>
