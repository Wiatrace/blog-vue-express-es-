import api from "./axios"

export const getPosts = () =>
    api.get('/posts')

export const searchPosts = (q) => 
    api.get('/search', {params: { q}})

export const deletePost = (id) =>
    api.delete(`/posts/${id}`)

export const createPost = (data) =>
    api.post('/posts', data)

export const updatePost = (data) =>
    api.put(`/posts/${id}`, data)