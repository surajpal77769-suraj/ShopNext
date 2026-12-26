import userModel from '../models/userModel.js';

// Register a new user
export const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const user = await userModel.create({ username, email, password });
    res.status(201).json({ message: 'User registered successfully', user });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
//login user
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    // Here you would typically compare the provided password with the stored hashed password
    res.status(200).json({ message: 'User logged in successfully', user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// Logout user
export const logoutUser = (req, res) => {
  // Implement logout logic here (e.g., clearing session or token)
  res.status(200).json({ message: 'User logged out successfully' });
};
