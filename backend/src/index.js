import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import cors from 'cors'
import morgan from 'morgan'
import complaintsRouter from './routes/complaints.js'
import newsRouter from './routes/news.js'

// optional in-memory mongo for dev
import { MongoMemoryServer } from 'mongodb-memory-server'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 4000

app.use(cors())
app.use(express.json({ limit: '10mb' }))
app.use(morgan('dev'))

app.get('/', (req, res) => res.json({ ok: true, message: 'Campus Connect API' }))

app.use('/api/complaints', complaintsRouter)
app.use('/api/news', newsRouter)

// global error handler
app.use((err, req, res, next) => {
  console.error(err)
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' })
})

let mongodInstance = null

async function start(){
  let uri = process.env.MONGODB_URI
  try{
    if(!uri){
      console.warn('MONGODB_URI not set — starting in-memory MongoDB for development')
      mongodInstance = await MongoMemoryServer.create()
      uri = mongodInstance.getUri()
    }

    await mongoose.connect(uri, { dbName: 'campus_connect' })
    console.log('Connected to MongoDB')
    app.listen(PORT, ()=> console.log(`Server listening on http://localhost:${PORT}`))
  }catch(err){
    console.error('Failed to start server', err)
    // ensure memory server stopped
    if(mongodInstance) await mongodInstance.stop().catch(()=>{})
    process.exit(1)
  }
}

// gracefully stop memory server on exit
process.on('SIGINT', async ()=>{
  if(mongodInstance){
    console.log('Stopping in-memory MongoDB')
    await mongodInstance.stop().catch(()=>{})
  }
  process.exit(0)
})

start()
