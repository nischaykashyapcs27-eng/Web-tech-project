import mongoose from 'mongoose'

const NewsSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, enum: ['Exam','Event','Placement','General'], default: 'General' },
  short: { type: String },
  full: { type: String },
  imageUrl: { type: String },
  pinned: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
})

export default mongoose.models.News || mongoose.model('News', NewsSchema)
