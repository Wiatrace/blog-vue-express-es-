import { ref, watch } from 'vue'
import { getPosts, searchPosts } from '../api/posts.api'

export function usePosts() {
  const posts = ref([])
  const searchQuery = ref('')
  const loading = ref(false)

  let debounceTimer = null
  let lastQuery = ''

  const loadPosts = async () => {
    loading.value = true
    try {
      const { data } = await getPosts()
      posts.value = data
    } finally {
      loading.value = false
    }
  }

  const search = async (q) => {
    lastQuery = q
    loading.value = true

    try {
      const { data } = await searchPosts(q)
      if (lastQuery === q) {
        posts.value = data.results
      }
    } catch {
    } finally {
      if (lastQuery === q) {
        loading.value = false
      }
    }
  }

    watch(searchQuery, (value) => {
    clearTimeout(debounceTimer)

    const q = value.trim()

    if (!q) {
        loadPosts()
        return
    }

    debounceTimer = setTimeout(() => {
        search(q)
    }, 400)
    })

  return {
    posts,
    searchQuery,
    loading,
    loadPosts
  }
}
