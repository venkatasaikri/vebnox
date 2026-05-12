// backend/controllers/authController.js
import User from '../models/User.js';
import jwt from 'jsonwebtoken';

// Helper function to generate JWT
const generateToken = (id, role) => {
  // Signs the token using your secret key and sets it to expire in 30 days
  return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
export const registerUser = async (req, res) => {
  const { email, password, role } = req.body;
  
  try {
    // 1. Check if the user already exists in the database
    const userExists = await User.findOne({ email });
    
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // 2. Create the new user
    // The pre-save middleware in your User model will automatically hash the password here
    const user = await User.create({ 
      email, 
      password, 
      role: role || 'user' 
    });

    // 3. Send back the user data along with the security token
    res.status(201).json({
      _id: user._id,
      email: user.email,
      role: user.role,
      token: generateToken(user._id, user.role),
    });
    
  } catch (error) {
    console.error("🔥 REGISTER ERROR:", error); 
    res.status(500).json({ message: 'Server error during registration' });
  }
};

// @desc    Authenticate a user & get token
// @route   POST /api/auth/login
// @access  Public
export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  
  try {
    // 1. Find the user by their email
    const user = await User.findOne({ email });
    
    // 2. Check if user exists AND the password matches
    // (matchPassword is a custom method we built in the User model)
    if (user && (await user.matchPassword(password))) {
      
      // 3. Send back the user data along with the security token
      res.json({
        _id: user._id,
        email: user.email,
        role: user.role,
        token: generateToken(user._id, user.role),
      });
      
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
    
  } catch (error) {
    console.error("🔥 LOGIN ERROR:", error); 
    res.status(500).json({ message: 'Server error during login' });
  }
};