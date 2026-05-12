// backend/controllers/aiController.js
import Business from '../models/Business.js';

// @desc    Generate a Google Business Profile Post
// @route   POST /api/ai/generate-post
export const generatePost = async (req, res) => {
  const { businessId, topic, tone } = req.body;

  try {
    const business = await Business.findById(businessId);
    if (!business) return res.status(404).json({ message: 'Business not found' });

    // ---------------------------------------------------------
    // 🚀 REAL API INTEGRATION GOES HERE IN THE FUTURE
    // const response = await openai.createChatCompletion({ ... });
    // ---------------------------------------------------------

    // 🛑 DUMMY MVP LOGIC (Simulates a 1.5-second AI generation)
    setTimeout(() => {
      let generatedText = '';
      if (tone === 'promotional') {
        generatedText = `🚨 Special Update from ${business.name}! 🚨\n\nLooking for the best service in ${business.location}? We've got you covered! ${topic ? `We wanted to let you know about: ${topic}.` : ''}\n\nCall us today or visit our website to learn more! 👇\n\n#${business.keywords?.[0] || 'LocalBusiness'} #Update`;
      } else {
        generatedText = `Hello ${business.location}! 👋\n\nAt ${business.name}, we pride ourselves on top-notch service. ${topic ? `Today, we're focusing on: ${topic}.` : 'We are always here to help our amazing community.'}\n\nGot questions? Drop them below or send us a message! ✨`;
      }
      
      res.json({ result: generatedText });
    }, 1500);

  } catch (error) {
    res.status(500).json({ message: 'Failed to generate post' });
  }
};

// @desc    Generate a reply to a customer review
// @route   POST /api/ai/generate-reply
export const generateReply = async (req, res) => {
  const { businessId, reviewText, sentiment } = req.body;

  try {
    const business = await Business.findById(businessId);
    if (!business) return res.status(404).json({ message: 'Business not found' });

    // 🛑 DUMMY MVP LOGIC (Simulates a 1.5-second AI generation)
    setTimeout(() => {
      let generatedReply = '';
      if (sentiment === 'positive') {
        generatedReply = `Hi there! Thank you so much for the wonderful review. The team at ${business.name} is thrilled to hear you had a great experience. We look forward to serving you again in ${business.location} soon!`;
      } else {
        generatedReply = `Hello. We are very sorry to hear that your experience did not meet expectations. At ${business.name}, we take this seriously. Please reach out to us directly so we can make this right.`;
      }
      
      res.json({ result: generatedReply });
    }, 1500);

  } catch (error) {
    res.status(500).json({ message: 'Failed to generate reply' });
  }
};