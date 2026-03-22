import mongoose from 'mongoose'
import dotenv from 'dotenv'
import News from './models/News.js'

dotenv.config()

async function seed(){
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/campus_connect'
  await mongoose.connect(uri)
  console.log('Connected to DB for seeding')
  await News.deleteMany({})
  await News.create([
    { title: 'Exam Timetable Published', category: 'Exam', short: 'Exam dates announced', full: 'Full details on portal', pinned: false },
    { title: 'Career Fair 2026', category: 'Event', short: 'Employers on campus', full: 'Details soon', pinned: true }
  ])
  console.log('Seeded news')
  process.exit(0)
}

seed().catch(e=>{console.error(e);process.exit(1)})
