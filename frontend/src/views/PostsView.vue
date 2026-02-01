<script setup>
import PostForm from '../components/PostForm.vue'
import { onMounted } from 'vue'
import { usePosts } from '../composables/usePosts'
import { useAuth } from '../composables/useAuth'
import { deletePost } from '../api/posts.api'

const { posts, loading, searchQuery, loadPosts } = usePosts()
const { logout } = useAuth()

onMounted(loadPosts)

const remove = async (id) => {
  await deletePost(id)
  loadPosts()
}
</script>

<template>
 <div class="min-h-screen bg-gray-50">
  <header class="bg-white shadow px-6 py-4 flex justify-between">
    <h1 class="font-bold text-xl">My Blog</h1>
    <button @click="logout" class="text-red-500">Logout</button>
  </header>

  <main class="max-w-4xl mx-auto p-6 space-y-6">
    <PostForm />

    <input
      v-model="searchQuery"
      placeholder="Search posts..."
      class="border px-4 py-2 rounded w-full"
    />

    <div v-if="loading">Loading...</div>

    <div
      v-for="post in posts"
      :key="post.id"
      class="bg-white p-4 rounded shadow"
    >
      <h2 class="font-bold text-lg">{{ post.title }}</h2>
      <p class="text-gray-700">{{ post.content }}</p>
    </div>
  </main>
</div>
</template>
