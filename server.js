const express = require("express");
const dotenv = require("dotenv");

var cors = require("cors");
const hpp = require("hpp");
const xss = require("xss-clean");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const mongoSanitize = require("express-mongo-sanitize");

const connectDB = require("./config/db");

// Load env vars.
dotenv.config({ path: "./config/config.env" });

// Import route files
const events = require("./routes/events");
const categories = require("./routes/categories");

// Third Party
const morgan = require("morgan");
var clc = require("cli-color");

var error = clc.red.bold;
var warn = clc.yellow.bold;
var notice = clc.blue.bold;

// Middlewares
const logger = require("./middleware/logger");
const errorHandler = require("./middleware/error");

// Connect to Database
connectDB();

// Create express server
const app = express();

// Body parser
app.use(express.json());

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
  app.use(logger);
}

// Sanitize data to prevent NoSQL injections
app.use(mongoSanitize());

// Use Helmet!
app.use(helmet());

// Prevents XSS scripting
app.use(xss());

// Prevents HTTP Parameter Pollution attacks
app.use(hpp());

// Limits repeated requests to APIs and/or endpoints such as password reset
const limiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
});

// Apply the rate limiting middleware to all requests
app.use(limiter);

// Enable CORS
app.use(cors());

// Mount routers
app.use("/api/v1/events", events);
app.use("/api/v1/categories", categories);

// Mongoose error handling middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5500;

const server = app.listen(
  PORT,
  console.log(
    notice(`Server running in ${process.env.NODE_ENV} mode on Port: ${PORT}`)
  )
);

// Handle unhandled promise rejections
process.on("unhandledRejection", (err, promise) => {
  console.log(error(`Unhandled Error: ${err.message}`));
  // Close server & exit process
  server.close(() => process.exit(1));
});
