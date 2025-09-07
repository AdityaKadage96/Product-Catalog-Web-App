// function isLoggedIn(req, res, next) {
//   if (!req.session.userId) {
//     return res.redirect("/login");
//   }
//   next();
// }

// const isLoggedIn = (req, res, next) => {
//   if (req.session && req.session.user) {
//     next();
//   } else {
//     req.flash("error", "You must be logged in");
//     res.redirect("/login");
//   }
// };
// module.exports = isLoggedIn;

// module.exports = function isLoggedIn(req, res, next) {
//   if (req.isAuthenticated && req.isAuthenticated()) {
//     return next();
//   }
//   req.flash("error", "You must be logged in");
//   res.redirect("/login");
// };

// module.exports=function isLoggedIn(req, res, next) {
//   if (req.isAuthenticated()) {
//     return next();
//   }
//   res.redirect("/login");
// }


//----------------------------------------------------------

// const isLoggedIn = (req, res, next) => {
//   if (req.session.user) {
//     return next();
//   } else {
//     req.flash("error", "You must be logged in.");
//     return res.redirect("/login");
//   }
// };

// module.exports = { isLoggedIn };

// module.exports = function isLoggedIn(req, res, next) {
//   if (req.isAuthenticated && req.isAuthenticated()) {
//     return next();
//   }
//   req.flash("error", "You must be signed in first!");
//   res.redirect("/auth/login");
// };

///--------------------updated code new--------------------------------------------------------

// middleware/authMiddleware.js
const Product = require("../models/Product");

module.exports.isLoggedIn = (req, res, next) => {
  if (!req.user) {
    return res.status(401).send("You must be logged in.");
  }
  next();
};

module.exports.isOwner = async (req, res, next) => {
  // const Product = require("../models/Product");
  const { id } = req.params;

  try {
    const product = await Product.findById(id).populate("owner");

    if (!product) {
      return res.status(404).send("Product not found");
    }

    if (!product.owner || !req.user || product.owner._id.toString() !== req.user._id.toString()) {
      return res.status(403).send("You are not authorized to modify this product");
    }

    next();
  } catch (err) {
    console.error("Authorization Error:", err);
    res.status(500).send("Server Error");
  }
};
