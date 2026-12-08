// Global request logger middleware (to be implemented in Task 3)
const requestLogger = (req, res, next) => {
  next();
};

module.exports = requestLogger;
