const User = require('../models/userSchema');

exports.register = async (req, res) => {
  try {
    const { email } = req.body;

    // 1️⃣ Check if email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        status: 'failed',
        errors: { email: 'Email already exists' },
      });
    }

    // 2️⃣ Create user
    const user = await User.create(req.body);

    // 3️⃣ Generate JWT
    const token = user.getJwtToken();

    res.status(201).json({
      status: 'success',
      message: 'User registered successfully',
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
        token,
      },
    });
  } catch (error) {
    // Mongoose validation errors
    if (error.name === 'ValidationError') {
      const errors = {};
      Object.keys(error.errors).forEach((key) => {
        errors[key] = error.errors[key].message;
      });
      return res.status(400).json({ status: 'failed', errors });
    }

    // Other unexpected errors
    res.status(500).json({ status: 'failed', message: error.message });
  }
};
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1️⃣ Find user + explicitly include password
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      return res.status(400).json({
        status: 'failed',
        errors: { email: 'Invalid credentials' },
      });
    }

    // 2️⃣ Compare password
    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res.status(400).json({
        status: 'failed',
        errors: { password: 'Invalid credentials' },
      });
    }

    // 3️⃣ Generate token
    const token = user.getJwtToken();

    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    // 4️⃣ Success response
    res.status(200).json({
      status: 'success',
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
    });
  } catch (error) {
    res.status(500).json({
      status: 'failed',
      message: error.message,
    });
  }
};

exports.logout = (req, res) => {
  res
    .cookie('token', '', {
      httpOnly: true,
      expires: new Date(0),
    })
    .status(200)
    .json({
      status: 'success',
      message: 'Logged out successfully',
    });
};
