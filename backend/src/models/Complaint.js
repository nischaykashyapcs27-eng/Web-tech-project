import mongoose from 'mongoose'

const ComplaintSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  department: { type: String },
  priority: { type: String, enum: ['Low','Medium','High'], default: 'Low' },
  status: { type: String, enum: ['Pending','In Progress','Resolved'], default: 'Pending' },
  anonymous: { type: Boolean, default: false },
  attachmentUrl: { type: String },
  createdAt: { type: Date, default: Date.now }
})

export default mongoose.models.Complaint || mongoose.model('Complaint', ComplaintSchema)
