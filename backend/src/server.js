import dotenv from 'dotenv'
dotenv.config()

import app from './app.js'
import sequelize from './config/database.js'
import { initModels } from './models/initModels.js'
import { createPostsIndex } from './elastic/posts.index.js'

const PORT = process.env.PORT || 3000

async function start() {
    initModels()
    try {
        await sequelize.authenticate()
        console.log('database conntected')

        createPostsIndex()

        await sequelize.sync()
        console.log('models synced')

        app.listen(PORT, () =>{
            console.log(`server running on port ${PORT}`)
        })
    }catch(e){
        console.log('server error', e)
    }

}

start()