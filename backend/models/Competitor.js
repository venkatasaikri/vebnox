// backend/models/Competitor.js
import mongoose from 'mongoose';

const competitorSchema = new mongoose.Schema({
  business: { type: mongoose.Schema.Types.ObjectId, ref: 'Business', required: true },
  name: { type: String, required: true },
  rating: { type: Number, required: true },
  reviewCount: { type: Number, required: true }
}, { timestamps: true });

export default mongoose.model('Competitor', competitorSchema);