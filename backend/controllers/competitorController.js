// backend/controllers/competitorController.js
import Competitor from '../models/Competitor.js';

// @desc    Get competitors for a specific business
// @route   GET /api/competitors/:businessId
export const getCompetitors = async (req, res) => {
  try {
    const competitors = await Competitor.find({ business: req.params.businessId }).sort({ reviewCount: -1 });
    res.json(competitors);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch competitors' });
  }
};

// @desc    Add a new competitor
// @route   POST /api/competitors
export const addCompetitor = async (req, res) => {
  const { businessId, name, rating, reviewCount } = req.body;

  try {
    const competitor = await Competitor.create({
      business: businessId,
      name,
      rating: Number(rating),
      reviewCount: Number(reviewCount)
    });
    res.status(201).json(competitor);
  } catch (error) {
    res.status(500).json({ message: 'Failed to add competitor' });
  }
};

// @desc    Update a competitor (so users can manually refresh their stats)
// @route   PUT /api/competitors/:id
export const updateCompetitor = async (req, res) => {
  const { rating, reviewCount } = req.body;

  try {
    const competitor = await Competitor.findByIdAndUpdate(
      req.params.id,
      { rating: Number(rating), reviewCount: Number(reviewCount) },
      { new: true }
    );
    res.json(competitor);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update competitor' });
  }
};

// @desc    Delete a competitor
// @route   DELETE /api/competitors/:id
export const deleteCompetitor = async (req, res) => {
  try {
    await Competitor.findByIdAndDelete(req.params.id);
    res.json({ message: 'Competitor removed' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete competitor' });
  }
};