const User = require('../models/userSchema');

const getUsers = async (req, res) => {
  try {
    const users = await User.find().visibleFor(req.user);

    res.status(200).json({
      status: 'success',
      results: users.length,
      data: { users },
    });
  } catch (error) {
    res.status(500).json({
      status: 'failed',
      message: error.message,
    });
  }
};

module.exports = { getUsers };
