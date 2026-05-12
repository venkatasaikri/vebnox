// backend/models/Business.js
import mongoose from 'mongoose';

const businessSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  location: { type: String, required: true }, // Added location
  googleMapsLink: { type: String, required: true }, // Added Google Maps link
  keywords: [{ type: String }], // Added keywords array
  
  // Baseline Metrics (Used by Task Engine later)
  metrics: {
    reviewCount: { type: Number, default: 0 },
    averageRating: { type: Number, default: 0 },
    lastPostDate: { type: Date, default: null },
    reviewRequestsSent: { type: Number, default: 0 },
    reviewLinksClicked: { type: Number, default: 0 },
  }
}, { timestamps: true });

export default mongoose.model('Business', businessSchema);