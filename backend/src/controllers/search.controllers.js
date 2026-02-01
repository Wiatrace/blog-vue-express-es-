import client from '../config/elastic.js'
import ApiError from '../utils/ApiError.js'

export const searchPosts = async (req, res, next) => {
  try {
    const { q, page = 1, limit = 10 } = req.query

    if (!q) {
      return next(ApiError.BadRequest('Query is required'))
    }

    const from = (page - 1) * limit

    const response = await client.search({
      index: 'posts',
      from,
      size: Number(limit),
      query: {
        multi_match: {
          query: q,
          fields: ['title^3', 'content']
        }
      }
    })

    const hits = response.hits.hits

    const results = hits.map(hit => ({
      id: hit._id,
      ...hit._source
    }))

    return res.json({
      page: Number(page),
      limit: Number(limit),
      total: response.hits.total.value,
      results
    })

  } catch (e) {
    console.error('ELASTIC SEARCH ERROR:', e.message)
    return next(ApiError.internal('Search error'))
  }
}
