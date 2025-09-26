const path = require("path");

// Import Utils
const ErrorResponse = require("../utils/errorResponse");

// Import Middlewares
const asyncHandler = require("../middleware/async");

// Import Models
const Event = require("../models/Event");
const { isValidCategory, getCategoryByName } = require("../utils/constants");

// @desc   Get all events
// @route   GET -> /api/v1/events
exports.getAllEvents = asyncHandler(async (req, res, next) => {
  const {
    category,
    sortBy = "date",
    order = "asc",
    page = 1,
    limit = 10,
    search,
  } = req.query;

  // Parse pagination parameters
  const pageNum = parseInt(page, 10);
  const limitNum = parseInt(limit, 10);
  const skip = (pageNum - 1) * limitNum;

  // Validate pagination parameters
  if (pageNum < 1) {
    return res.status(400).json({
      success: false,
      message: "Page number must be greater than 0",
    });
  }

  if (limitNum < 1 || limitNum > 100) {
    return res.status(400).json({
      success: false,
      message: "Limit must be between 1 and 100",
    });
  }

  // Build filter
  const filter = {};

  // Category filter
  if (category && category !== "all") {
    // Check if multiple categories are provided
    if (category.includes(",")) {
      const categories = category
        .split(",")
        .map((cat) => cat.trim().toLowerCase());

      // Validate all categories
      const invalidCategories = categories.filter(
        (cat) => !isValidCategory(cat)
      );
      if (invalidCategories.length > 0) {
        return res.status(400).json({
          success: false,
          message: `Invalid categories: ${invalidCategories.join(", ")}`,
        });
      }

      filter.category = { $in: categories };
    } else {
      // Single category
      if (isValidCategory(category)) {
        filter.category = category;
      } else {
        return res.status(400).json({
          success: false,
          message: "Invalid category",
        });
      }
    }
  }

  // Search filter (search in title and description)
  if (search) {
    filter.$or = [
      { title: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
    ];
  }

  // Build sort
  const sortOrder = order === "desc" ? -1 : 1;
  const sortOptions = {};

  // Allow sorting by different fields
  const allowedSortFields = ["date", "title", "createdAt", "updatedAt"];
  if (allowedSortFields.includes(sortBy)) {
    sortOptions[sortBy] = sortOrder;
  } else {
    sortOptions.date = sortOrder; // Default to date sorting
  }

  // Get total count for pagination
  const totalEvents = await Event.countDocuments(filter);
  const totalPages = Math.ceil(totalEvents / limitNum);

  // Get events with pagination
  const events = await Event.find(filter)
    .sort(sortOptions)
    .skip(skip)
    .limit(limitNum);

  // Calculate pagination info
  const hasNextPage = pageNum < totalPages;
  const hasPrevPage = pageNum > 1;

  res.status(200).json({
    success: true,
    data: events,
    count: totalEvents,
    pagination: {
      currentPage: pageNum,
      totalPages: totalPages,
      recordPerPage: limitNum,
      hasNextPage: hasNextPage,
      hasPrevPage: hasPrevPage,
      nextPage: hasNextPage ? pageNum + 1 : null,
      prevPage: hasPrevPage ? pageNum - 1 : null,
    },
  });
});

// @desc   Get single event
// @route   GET -> /api/v1/events/:id
exports.getSingleEvent = asyncHandler(async (req, res, next) => {
  const event = await Event.findById(req.params.id);

  if (!event) {
    return next(
      new ErrorResponse(`Resource not found with id of ${req.params.id}`, 404)
    );
  }

  res.status(200).json({
    success: true,
    data: event,
  });
});

// @desc   Create a event
// @route   POST -> /api/v1/events
exports.createEvent = asyncHandler(async (req, res, next) => {
  const event = await Event.create(req.body);

  res
    .status(201)
    .json({ success: true, data: event, msg: "Event created successfully" });
});

// @desc   Update a event
// @route   PUT -> /api/v1/events/:id
exports.updateEvent = asyncHandler(async (req, res, next) => {
  let event = await Event.findById(req.params.id);

  if (!event) {
    return next(
      new ErrorResponse(`Resource not found with id of ${req.params.id}`, 404)
    );
  }

  // event = await Event.findByIdAndUpdate(req.params.id, req.body, {
  //   new: true,
  //   runValidators: true,
  // });

  event = await Event.findOneAndUpdate({ _id: req.params.id }, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    data: event,
    msg: "Event updated successfully",
  });
});

// @desc   Delete a event
// @route   DELETE -> /api/v1/events/:id
exports.deleteEvent = asyncHandler(async (req, res, next) => {
  const event = await Event.findByIdAndDelete(req.params.id);

  res.status(200).json({
    success: true,
    data: {},
    msg: "Event deleted",
  });
});
