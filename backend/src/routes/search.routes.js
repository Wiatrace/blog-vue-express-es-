import { Router } from "express";
import { searchPosts } from "../controllers/search.controllers.js";

const router = Router()
router.get('/', searchPosts)

export default router