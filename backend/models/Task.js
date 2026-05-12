// backend/models/Task.js
import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
  business: { type: mongoose.Schema.Types.ObjectId, ref: 'Business', required: true },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Who is doing this task
  
  title: { type: String, required: true },
  type: { type: String, enum: ['Reputation', 'Engagement', 'Optimization'], required: true },
  impact: { type: String, enum: ['high', 'medium', 'low'], required: true },
  
  // Updated statuses
  status: { 
    type: String, 
    enum: ['Pending', 'Completed', 'Blocked'], 
    default: 'Pending' 
  },
  
  // Proof of completion
  proof: {
    provided: { type: Boolean, default: false },
    type: { type: String, enum: ['link', 'image', null], default: null },
    url: { type: String, default: null }, // URL to screenshot or live Google Maps post
    submittedAt: { type: Date }
  }
}, { timestamps: true });

export default mongoose.model('Task', taskSchema);