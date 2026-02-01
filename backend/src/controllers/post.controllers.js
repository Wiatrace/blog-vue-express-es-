import Post from '../models/Post.js'
import User from '../models/User.js'
import { indexPost } from '../elastic/posts.service.js'
import { removePostFromIndex } from '../elastic/posts.service.js'
import { updatePostIndex } from '../elastic/posts.service.js'
import ApiError from '../utils/ApiError.js'

export const createPost = async (req,res, next) => {
    try{
        const {title, content} = req.body

        if(!title || !content){
            return next(ApiError.BadRequest('Title and content requred'))
        }

        const post = await Post.create({
            title,
            content,
            authorId: req.user.id
        })

        await post.save()
        indexPost(post).catch(err => {
        console.error('ASYNC ELASTIC ERROR:', err.message)
        })

        return res.status(201).json(post)
    }catch (e) {
    console.log(e)
    return next(ApiError.internal(e.message))
}
}

export const getAllPosts = async (req,res,next) => {
    try{
        const posts = await Post.findAll({
            include: {
                model: User,
                attributes: ['id', 'email']
            },
            order: [['createdAt', 'Desc']]
        })
        res.json(posts)
    }catch(e){
        return next(ApiError.internal(e.message))
    }
}

export const getPostById = async(req, res,next) => {
    try{
        const post = await Post.findByPk(req.params.id,{
            include:{
                model: User,
                attributes: ['id', 'email']
            }
        })

        if(!post){
            return next(ApiError.notFound('Post not found'))
        }

        res.json(post)
    } catch(e){
        return next(ApiError.internal(e.message))
    }
}

export const updatePost = async (req,res,next) => {
    try{
        const {title,content} = req.body
        const post = await Post.findByPk(req.params.id)

        if(!post){
            return next(ApiError.notFound('Post not found'))
        }
        if(post.authorId !== req.user.id){
            return next(ApiError.forbidden('No access'))
        }
        post.title = title ?? post.title
        post.content = content ?? post.content

        await post.save()
        updatePostIndex(post).catch(e => {
        console.error('ASYNC ELASTIC ERROR:', e.message)
        })

        res.json(post)
    }catch(e){
        return next(ApiError.internal(e.message))
    }
}

export const deletePost = async (req,res,next) => {
    try{
        const post = await Post.findByPk(req.params.id)

        if(!post){
            return next(ApiError.notFound('Post not found'))
        }

        if(post.authorId !== req.user.id){
            return next(ApiError.forbidden('No access'))
        }

        await post.destroy()

        removePostFromIndex(post.id).catch(e => {
        console.error('ASYNC ELASTIC ERROR:', e.message)
        })
        res.json({message: 'Post deleted'})
    }catch(e){
        return next(ApiError.internal(e.message))
    }
}