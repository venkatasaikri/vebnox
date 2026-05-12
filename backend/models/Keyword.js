// backend/models/Keyword.js
import mongoose from 'mongoose';

// Schema for individual rank entries over time
const rankEntrySchema = new mongoose.Schema({
  rank: { type: Number, required: true },
  date: { type: Date, default: Date.now }
});

const keywordSchema = new mongoose.Schema({
  business: { type: mongoose.Schema.Types.ObjectId, ref: 'Business', required: true },
  keyword: { type: String, required: true },
  location: { type: String, required: true },
  history: [rankEntrySchema] // Array to hold the ranking history
}, { timestamps: true });

export default mongoose.model('Keyword', keywordSchema);