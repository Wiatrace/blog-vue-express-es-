import client from "../config/elastic.js";

export async function createPostsIndex() {
 try {
    console.log('ES init start')

    const exists = await client.indices.exists({
      index: 'posts'
    })

    if (!exists) {
      await client.indices.create({
        index: 'posts',
        settings: {
          number_of_shards: 1,
          number_of_replicas: 0
        },
        mappings: {
          properties: {
            title: { type: 'text' },
            content: { type: 'text' },
            authorId: { type: 'integer' },
            createdAt: { type: 'date' }
          }
        }
      })
      console.log('ES index posts created')
    }
  } catch (e) {
    console.error('ES INIT ERROR (ignored):', e.message)
  }
}