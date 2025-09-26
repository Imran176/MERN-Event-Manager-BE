class ErrorResponse extends Error {
  // constructor is method that runs when we instantiate (the creation of a new instance of the class) an object from a class
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}

module.exports = ErrorResponse;
