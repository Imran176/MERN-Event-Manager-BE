// The purpose of this middleware is to log the requests in the console

var clc = require("cli-color");

var warn = clc.yellow.bold;

// Logger Middleware
const logger = (req, res, next) => {
  console.log(
    warn(
      `${req.method} => ${req.protocol}://${req.get("host")}${req.originalUrl}`
    )
  );

  next();
};

module.exports = logger;
