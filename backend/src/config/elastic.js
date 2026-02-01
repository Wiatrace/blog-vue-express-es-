import { Client } from '@elastic/elasticsearch'
import dotenv from 'dotenv'

dotenv.config()

const client = new Client({
    node: 'http://localhost:9200', 
    sniffOnStart: false,
    sniffInterval: false,
    requestTimeout: 10000,
})

export default client