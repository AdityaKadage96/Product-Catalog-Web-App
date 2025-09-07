const Product = require("../models/Product");
const User = require("../models/User");

// module.exports.renderProfile = async (req, res) => {
//   try {
//     const userId = req.user._id;
//     const products = await Product.find({ owner: userId });
//     res.render("users/profile", { products, user: req.user });
//   } catch (err) {
//     console.error(err);
//     res.redirect("/");
//   }
// };

module.exports.getMyProfile = async (req, res) => {
  try {
    const user = req.user;
    const products = await Product.find({ owner: user._id });
    res.render("users/myProfile", { user, products });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};

// module.exports.getPublicProfile = async (req, res) => {
//   try {
//     const user = await User.findById(req.params.id);
//     if (!user) {
//       req.flash("error", "User not found");
//       return res.redirect("/products");
//     }

//     const products = await Product.find({ owner: user._id });

//     res.render("users/publicProfile", { user, products });
//   } catch (err) {
//     console.error("Error loading public profile:", err);
//     req.flash("error", "Something went wrong.");
//     res.redirect("/products");
//   }
// };

module.exports.getPublicProfile = async (req, res) => {
  try {
    const userId = req.params.id;

    // Find the user
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).send("User not found");
    }

    // Find products created by the user
    const products = await Product.find({ owner: userId });

    res.render("users/userProfile", { user, products });
  } catch (err) {
    console.error(err);
    res.status(500).send("Something went wrong");
  }
};