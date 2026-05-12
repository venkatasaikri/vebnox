// backend/controllers/rankController.js
import Keyword from '../models/Keyword.js';
import Business from '../models/Business.js';

// @desc    Get all tracked keywords for a business
// @route   GET /api/ranks/:businessId
export const getKeywords = async (req, res) => {
  try {
    const keywords = await Keyword.find({ business: req.params.businessId });
    res.json(keywords);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch keywords' });
  }
};

// @desc    Add a new keyword to track
// @route   POST /api/ranks
export const addKeyword = async (req, res) => {
  const { businessId, keyword, location } = req.body;

  try {
    const newKeyword = await Keyword.create({
      business: businessId,
      keyword,
      location,
      history: [] // Starts empty
    });
    res.status(201).json(newKeyword);
  } catch (error) {
    res.status(500).json({ message: 'Failed to add keyword' });
  }
};

// @desc    Add a manual rank entry to a keyword's history
// @route   POST /api/ranks/:keywordId/entry
export const addRankEntry = async (req, res) => {
  const { rank } = req.body;

  try {
    const keywordDoc = await Keyword.findById(req.params.keywordId);
    
    if (!keywordDoc) {
      return res.status(404).json({ message: 'Keyword not found' });
    }

    // Push the new rank into the history array
    keywordDoc.history.push({ rank: Number(rank) });
    
    const updatedKeyword = await keywordDoc.save();
    res.json(updatedKeyword);
  } catch (error) {
    res.status(500).json({ message: 'Failed to add rank entry' });
  }
};