// module.exports = (req, res, next) => {
//   if (!req.session.userId) {
//     req.session.error = "You must be logged in first!";
//     return res.redirect("/login");
//   }
//   next();
// };

module.exports = function isLoggedIn(req, res, next) {
  if (req.isAuthenticated && req.isAuthenticated()) {
    return next();
  }
  req.flash("error", "You must be logged in");
  res.redirect("/login");
};

