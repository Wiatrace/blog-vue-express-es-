import ApiError from "../utils/ApiError.js"

export default function errorMiddleware(err,req,res,next){
    console.error('GLOBAL ERROR:',err)

    if (err instanceof  ApiError){
        return res.status(err.status).json({
            message: err.message
        })
    }

    return res.status(500).json({
        message: 'Unexpected error'
    })
}