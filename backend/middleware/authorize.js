// Role-based authorization middleware (to be implemented in Task 3)
const authorize = (...roles) => (req, res, next) => {
  next();
};

module.exports = authorize;
