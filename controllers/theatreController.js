const Theatre = require('../models/theatreModel');

// @desc    Get all theatres
// @route   GET /api/theatres
// @access  Public
const getTheatres = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 50; // Default to 50 theatres per page
    const skip = (page - 1) * limit;

    const theatres = await Theatre.find({})
      .skip(skip)
      .limit(limit);

    const total = await Theatre.countDocuments({});

    res.status(200).json({
      success: true,
      count: theatres.length,
      pagination: {
        total,
        page,
        pages: Math.ceil(total / limit)
      },
      data: theatres
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

module.exports = {
  getTheatres
};
