// Import Middlewares
const asyncHandler = require("../middleware/async");

const { STATIC_CATEGORIES } = require("../utils/constants");

// @desc   Get all categories
// @route   GET -> /api/v1/categories
exports.getAllCategories = asyncHandler(async (req, res, next) => {
  res.status(200).json({
    success: true,
    count: STATIC_CATEGORIES.length,
    data: STATIC_CATEGORIES,
  });
});
