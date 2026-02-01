<script setup>
import { ref } from 'vue'
import api from '../api/axios'
import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const router = useRouter()

const submit = async () => {
  await api.post('/auth/register', {
    email: email.value,
    password: password.value
  })
  router.push('/login')
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <form
      @submit.prevent="submit"
      class="bg-white p-8 rounded-xl shadow-md w-96 space-y-4"
    >
      <h1 class="text-2xl font-bold text-center">Register</h1>

      <input
        v-model="email"
        type="email"
        placeholder="Email"
        class="w-full border rounded px-3 py-2"
      />

      <input
        v-model="password"
        type="password"
        placeholder="Password"
        class="w-full border rounded px-3 py-2"
      />

      <button
        type="submit"
        class="w-full bg-black text-white py-2 rounded hover:bg-gray-800"
      >
        Create account
      </button>

      <p class="text-center text-sm">
        Already have an account?
        <router-link to="/login" class="text-blue-500">Login</router-link>
      </p>
    </form>
  </div>
</template>
