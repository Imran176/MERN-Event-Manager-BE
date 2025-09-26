const mongoose = require("mongoose");
const { STATIC_CATEGORIES } = require("../utils/constants");
const { Schema } = mongoose;

// ================================================================
// ================================================================

const EventSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, "Please add a title"],
      trim: true,
      maxlength: [150, "Title can not be more than 150 characters"],
    },
    description: {
      type: String,
      trim: true,
      maxlength: 1000,
    },
    date: {
      type: Date,
      required: true,
    },
    category: {
      type: String,
      required: true,
      enum: STATIC_CATEGORIES.map((cat) => cat.name),
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Event", EventSchema);
