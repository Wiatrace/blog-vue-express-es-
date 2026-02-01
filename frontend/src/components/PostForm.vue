<script setup>
import { usePostForm } from '../composables/usePostsForm.js'

const props = defineProps({
  post: Object,
  onSaved: Function
})

const { title, content, loading, submit } = usePostForm(props.onSaved)

if (props.post) {
  title.value = props.post.title
  content.value = props.post.content
}
</script>

<template>
  <form @submit.prevent="submit(post?.id)" class="bg-white p-4 rounded mb-4">
    <input
      v-model="title"
      placeholder="Title"
      class="border p-2 w-full mb-2"
    />
    <textarea
      v-model="content"
      placeholder="Content"
      class="border p-2 w-full mb-2"
    />
    <button class="btn" :disabled="loading">
      {{ post ? 'Update' : 'Create' }}
    </button>
  </form>
</template>
