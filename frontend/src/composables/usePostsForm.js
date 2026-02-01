import { ref } from 'vue'
import { createPost, updatePost } from '../api/posts.api'

export function usePostForm(onSuccess){
    const title = ref('')
    const content = ref('')
    const loading = ref(false)

    const submit = async (postId = null) => {
        loading.value = true

        if(postId){
            await updatePost(postId, {title: title.value, content: content.value})
        }else{
            await createPost({title: title.value, content: content.value})
        }

    title.value = ''
    content.value = ''
    loading.value = false 
    onSuccess()
    }
    return{
        title,
        content,
        loading,
        submit
    }
}