import client from "../config/elastic.js"
import Post from '../models/Post.js'

export async function reindexPosts() {
  const posts = await Post.findAll()

  if (!posts.length) {
    console.log('No posts to reindex')
    return { indexed: 0 }
  }

  const body = posts.flatMap(post => [
    { index: { _index: 'posts', _id: post.id.toString() } },
    {
      title: post.title,
      content: post.content,
      authorId: post.authorId,
      createdAt: post.createdAt
    }
  ])

  const result = await client.bulk({
    refresh: true,
    body,
    request_timeout: 10000
  })

  if (result.errors) {
    const failed = result.items.filter(item => item.index?.error)
    console.error('Reindex errors:', failed)
  }

  return {
    indexed: posts.length
  }
}
