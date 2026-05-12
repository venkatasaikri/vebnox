// backend/controllers/reviewController.js
import Business from '../models/Business.js';

// @desc    Log that a review request was sent
// @route   POST /api/reviews/log-send/:businessId
// @access  Private
export const logReviewSent = async (req, res) => {
  try {
    const business = await Business.findById(req.params.businessId);
    
    if (!business) {
      return res.status(404).json({ message: 'Business not found' });
    }

    // Increment the sent counter by 1
    business.metrics.reviewRequestsSent += 1;
    await business.save();

    res.json({ message: 'Review request logged successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error logging review' });
  }
};

// @desc    Redirect customer to Google and log the click
// @route   GET /api/reviews/redirect/:businessId
// @access  Public (Anyone clicking the WhatsApp link hits this)
export const handleReviewRedirect = async (req, res) => {
  try {
    const business = await Business.findById(req.params.businessId);
    
    if (!business) {
      return res.status(404).send('Business not found');
    }

    // Increment the clicked counter by 1
    business.metrics.reviewLinksClicked += 1;
    await business.save();

    // Redirect the customer to the actual Google Maps link
    // (In a production app, you would ask users for their specific Google 'Review' link)
    res.redirect(business.googleMapsLink);
  } catch (error) {
    res.status(500).send('Server error processing redirect');
  }
};