import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
import ApiError from '../utils/ApiError.js'
dotenv.config()

export default function authMiddleware(req,res,next){
    const authHeader = req.headers.authorization


    if(!authHeader){
        return next(ApiError.unauthorized())
    }

    const token = authHeader
    .replace(/^Bearer\s+/i, '')
    .trim()

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded
        next()
    }catch(e){
        console.error('JWT VERIFY ERROR:', e.message)
        return next(ApiError.unauthorized('invalid token'))
    }
}