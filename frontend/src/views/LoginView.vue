<script setup>
import { ref } from 'vue'
import { useAuth } from '../composables/useAuth'

const email = ref('')
const password = ref('')
const { login } = useAuth()

const submit = async () => {
  await login(email.value, password.value)
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <form
      @submit.prevent="submit"
      class="bg-white p-8 rounded-xl shadow-md w-96 space-y-4"
    >
      <h1 class="text-2xl font-bold text-center">Login</h1>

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
        Sign in
      </button>
      <p class="text-center text-sm">
        No account?
        <router-link to="/register" class="text-blue-500">
            Register
        </router-link>
        </p>
    </form>
  </div>
</template>
