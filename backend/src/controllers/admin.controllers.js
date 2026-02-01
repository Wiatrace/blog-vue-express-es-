import { reindexPosts } from "../elastic/reindex.service.js"

export const reindexPostsControllers = async (req, res) => {
  res.json({ message: 'Reindex started' })

  reindexPosts().catch(e => {
    console.error('REINDEX BACKGROUND ERROR:', e)
  })
}