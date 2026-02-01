import { Router } from "express";
import{
    createPost,
    getAllPosts,
    getPostById,
    deletePost,
    updatePost
} from '../controllers/post.controllers.js'
import authMiddleware from "../middlewares/auth.middleware.js";

const router = Router()

router.post('/', authMiddleware, createPost)
router.get('/', getAllPosts)
router.get('/:id', getPostById)
router.delete('/:id', authMiddleware, deletePost)
router.put('/:id', authMiddleware, updatePost)

export default router