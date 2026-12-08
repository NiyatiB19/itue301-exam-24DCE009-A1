// JWT authentication guard middleware (to be implemented in Task 3)
const authGuard = (req, res, next) => {
  next();
};

module.exports = authGuard;
