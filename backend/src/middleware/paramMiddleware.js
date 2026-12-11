const AppError = require('../utils/appError');

// Used with router.param('id', validateIdParam).
// Rejects anything that is not a positive whole number with a clean 400
// BEFORE it can reach a SQL query.
const validateIdParam = (req, res, next, value) => {
  if (!/^[1-9]\d*$/.test(value) || !Number.isSafeInteger(Number(value))) {
    return next(new AppError('Invalid ID. It must be a positive whole number.', 400));
  }
  next();
};

module.exports = {
  validateIdParam
};