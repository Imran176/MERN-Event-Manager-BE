const express = require("express");

const router = express.Router();

// Import Controllers
const {
  getAllEvents,
  getSingleEvent,
  createEvent,
  updateEvent,
  deleteEvent,
} = require("../controllers/events");

router.route("/").get(getAllEvents).post(createEvent);

router.route("/:id").get(getSingleEvent).put(updateEvent).delete(deleteEvent);

module.exports = router;
