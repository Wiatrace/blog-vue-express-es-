import { Router } from "express"
import { reindexPostsControllers } from "../controllers/admin.controllers.js"
import authMiddleware from "../middlewares/auth.middleware.js"

const router = Router()

router.post('/reindex/posts', authMiddleware, reindexPostsControllers)

export default router