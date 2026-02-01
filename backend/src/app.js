import express from 'express'
import cors from 'cors'
import authRoutes from './routes/auth.routes.js'
import postRoutes from './routes/post.routes.js'
import searchRoutes from './routes/search.routes.js'
import adminRoutes from './routes/admin.routes.js'
import errorMiddleware from './middlewares/error.middleware.js'

const app = express() 

app.use(cors())
app.use(express.json())

app.use('/auth', authRoutes)
app.use('/posts', postRoutes)
app.use('/search', searchRoutes)
app.use('/admin', adminRoutes)

app.use(errorMiddleware)

export default app