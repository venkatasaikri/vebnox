// backend/controllers/businessController.js
import Business from '../models/Business.js';

// @desc    Get all businesses for the logged-in user
// @route   GET /api/businesses
export const getBusinesses = async (req, res) => {
  try {
    const businesses = await Business.find({ user: req.user._id });
    res.json(businesses);
  } catch (error) {
    res.status(500).json({ message: 'Server Error fetching businesses' });
  }
};

// @desc    Create a new business profile
// @route   POST /api/businesses
export const createBusiness = async (req, res) => {
  const { name, location, googleMapsLink, keywords } = req.body;

  try {
    const business = await Business.create({
      user: req.user._id, // Connects the business to the logged-in user
      name,
      location,
      googleMapsLink,
      keywords: keywords ? keywords.split(',').map((k) => k.trim()) : [],
    });

    res.status(201).json(business);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create business profile' });
  }
};

// @desc    Update a business profile
// @route   PUT /api/businesses/:id
export const updateBusiness = async (req, res) => {
  const { name, location, googleMapsLink, keywords } = req.body;

  try {
    const business = await Business.findById(req.params.id);

    if (!business) {
      return res.status(404).json({ message: 'Business not found' });
    }

    // Ensure the logged-in user owns this business
    if (business.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized to edit this business' });
    }

    business.name = name || business.name;
    business.location = location || business.location;
    business.googleMapsLink = googleMapsLink || business.googleMapsLink;
    
    if (keywords) {
      business.keywords = keywords.split(',').map((k) => k.trim());
    }

    const updatedBusiness = await business.save();
    res.json(updatedBusiness);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update business' });
  }
};

// @desc    Delete a business profile
// @route   DELETE /api/businesses/:id
export const deleteBusiness = async (req, res) => {
  try {
    const business = await Business.findById(req.params.id);

    if (!business) {
      return res.status(404).json({ message: 'Business not found' });
    }

    // Ensure the logged-in user owns this business
    if (business.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized to delete this business' });
    }

    await business.deleteOne();
    res.json({ message: 'Business profile removed' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete business' });
  }
};