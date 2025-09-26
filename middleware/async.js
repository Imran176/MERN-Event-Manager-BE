// The purpose of this middleware is to avoid repeating the try-catch block in our code.

const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;
