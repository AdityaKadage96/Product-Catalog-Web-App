// // const User = require("../models/User");

// // exports.getLogin = (req, res) => {
// //   res.render("auth/login");
// // };

// // exports.postLogin = async (req, res) => {
// //   const { username, password } = req.body;
// //   const user = await User.findOne({ username });
// //   if (!user) return res.send("Invalid username or password");

// //   const isMatch = await user.comparePassword(password);
// //   if (!isMatch) return res.send("Invalid username or password");

// //   req.session.userId = user._id;
// //   res.redirect("/products");
// // };

// // exports.logout = (req, res) => {
// //   req.session.destroy(() => {
// //     res.redirect("/login");
// //   });
// // };

// //------------------------------------------------------------------------------

// const User = require("../models/User");
// const bcrypt = require("bcrypt");

// module.exports.renderRegisterForm = (req, res) => {
//   res.render("auth/register");
// };

// // module.exports.showLoginForm = (req, res) => {
// //   res.render("auth/login");
// // };

// // module.exports.registerUser = async (req, res) => {
// //   try {
// //     const { username, email, password } = req.body;
// //     const hashedPassword = await bcrypt.hash(password, 12);
// //     const user = new User({ username, email, password: hashedPassword });
// //     await user.save();
// //     req.session.userId = user._id;
// //     req.flash("success", "Welcome! Registered successfully.");
// //     res.redirect("/products");
// //   } catch (err) {
// //     req.flash("error", "Registration failed.");
// //     res.redirect("/register");
// //   }
// // };
// // module.exports.registerUser = async (req, res) => {
// //   const { username, email, password } = req.body;

// //   try {
// //     const hashedPassword = await bcrypt.hash(password, 10);

// //     const user = new User({
// //       username,
// //       email,
// //       password: hashedPassword
// //     });

// //     await user.save();
// //     res.redirect('/auth/login');
// //   } catch (err) {
// //     console.error(err);
// //     res.render('auth/register', { error: 'Registration failed' });
// //   }
// // };

// // module.exports.registerUser = async (req, res) => {
// //   const { username, email, password } = req.body;

// //   try {
// //     // Hash password before saving
// //     const hashedPassword = await bcrypt.hash(password, 10);

// //     const newUser = new User({
// //       username,
// //       email,
// //       password: hashedPassword,
// //     });

// //     await newUser.save();

// //     res.render("auth/login", {
// //       success: "Registration successful. Please login.",
// //       error: null,
// //     });
// //   } catch (err) {
// //     console.error(err);
// //     res.render("auth/register", {
// //       error: "Registration failed.",
// //       success: null,
// //     });
// //   }
// // };

// module.exports.registerUser = async (req, res) => {
//   const { username, email, password } = req.body;

//   try {
//     const newUser = new User({ username, email, password }); // Don't hash manually
//     await newUser.save();
//     res.redirect("/auth/login");
//   } catch (err) {
//     console.error(err);
//     res.render("auth/register", {
//       error: "Registration failed",
//       success: null,
//     });
//   }
// };


// module.exports.renderLoginForm = (req, res) => {
//   res.render("auth/login");
// };

// // controllers/authController.js
// // module.exports.showRegisterForm = (req, res) => {
// //   res.render("auth/register");
// // };


// // module.exports.loginUser = async (req, res) => {
// //   try {
// //     const { username, password } = req.body;
// //     const user = await User.findOne({ username });
// //     if (!user) {
// //       req.flash("error", "Invalid username or password");
// //       return res.redirect("/auth/login");
// //     }

// //     const isMatch = await bcrypt.compare(password, user.password);
// //     if (!isMatch) {
// //       req.flash("error", "Invalid username or password");
// //       return res.redirect("/auth/login");
// //     }

// //     req.session.userId = user._id;
// //     req.flash("success", "Welcome back!");
// //     res.redirect("/products");
// //   } catch (err) {
// //     req.flash("error", "Login failed.");
// //     res.redirect("/auth/login");
// //   }
// // };

// // module.exports.loginUser = async (req, res) => {
// //   const { username, password } = req.body;

// //   try {
// //     const user = await User.findOne({ username });

// //     if (!user) {
// //       return res.render("auth/login", {
// //         error: "Invalid username or password",
// //         success: null,
// //       });
// //     }

// //     // const isMatch = await bcrypt.compare(password, user.password);
// //     // const isMatch = await user.comparePassword(password, user.password);
// //      const isMatch = await user.comparePassword(password); // ✅ Correct usage
// //     if (!isMatch) {
// //       return res.render("auth/login", {
// //         error: "Invalid username or password",
// //         success: null,
// //       });
// //     }

// //     // Save user session
// //     req.session.user = user;
// //     res.redirect("/products"); // or any route you want after login
// //   } catch (err) {
// //     console.error(err);
// //     res.render("auth/login", {
// //       error: "Something went wrong",
// //       success: null,
// //     });
// //   }
// // };

// module.exports.loginUser = async (req, res) => {
//   const { username, password } = req.body;

//   try {
//     const user = await User.findOne({ username });

//     if (!user) {
//       return res.render("auth/login", {
//         error: "Invalid username or password",
//         success: null,
//       });
//     }

//     // ✅ compare password using method from User model
//     const isMatch = await user.comparePassword(password);

//     if (!isMatch) {
//       return res.render("auth/login", {
//         error: "Invalid username or password",
//         success: null,
//       });
//     }

//     // ✅ Save user session
//     req.session.userId = user._id;
//     res.redirect("/products");
//   } catch (err) {
//     console.error(err);
//     res.render("auth/login", {
//       error: "Something went wrong",
//       success: null,
//     });
//   }
// };


// // module.exports.logoutUser = (req, res) => {
// //   req.session.destroy();
// //   res.redirect("/login");
// // };
// module.exports.logoutUser = (req, res) => {
//   req.session.destroy((err) => {
//     if (err) {
//       console.error("Logout error:", err);
//       return res.redirect("/products");
//     }
//     res.redirect("/auth/login");
//   });
// };

//------------------------------updated code----------------------
const User = require("../models/User");
const passport = require("passport");

// Show login form
module.exports.renderLoginForm = (req, res) => {
  res.render("auth/login"); // views/auth/login.ejs
};

// Handle login
// module.exports.loginUser = passport.authenticate("local", {
//   successRedirect: "/products",
//   failureRedirect: "/login",
//   failureFlash: true,
// });

// Update this in authController.js
module.exports.loginUser = (req, res, next) => {
  passport.authenticate("local", (err, user, info) => {
    if (err) return next(err);
    if (!user) {
      req.flash("error", "Invalid credentials");
      return res.redirect("/login");
    }

    req.logIn(user, (err) => {
      if (err) return next(err);

      // ✅ Manually store user ID in session
      req.session.userId = user._id;
      console.log("Session set: ", req.session.userId);

      return res.redirect("/products");
    });
  })(req, res, next);
};


// Show register form
module.exports.renderRegisterForm = (req, res) => {
  res.render("auth/register"); // views/auth/register.ejs
};

// Handle user registration
// module.exports.registerUser = async (req, res) => {
//   try {
//     const { username, password } = req.body;
//     const user = new User({ username });
//     const registeredUser = await User.register(user, password); // from passport-local-mongoose

//     req.login(registeredUser, (err) => {
//       if (err) return next(err);
//       res.redirect("/products");
//     });
//   } catch (err) {
//     console.log("Registration error:", err);
//     res.redirect("/register");
//   }
// };
// module.exports.registerUser = async (req, res) => {
//   const { username, password, email } = req.body;
//   try {
//     const newUser = new User({ username, email }); // Don't pass password here
//     await User.register(newUser, password); // This hashes password & saves
//     res.redirect("/login");
//   } catch (err) {
//     console.log("Registration error:", err);
//     res.status(400).send("Registration failed. " + err.message);
//   }
// };

//module.// controllers/authController.js

module.exports.registerUser = async (req, res) => {
  const { username, email, password } = req.body;
  try {
    const user = new User({ username, email });

    await User.register(user, password);

    req.login(user, (err) => {
      if (err) {
        console.log("Login after registration failed", err);
        return res.redirect("/login");
      }

      // ✅ Save userId in session
       req.session.userId = user._id;
      return res.redirect("/products"); // Or your homepage
    });
    
  } catch (err) {
    console.error("Registration error:", err);
    
    let errorMessage = "Something went wrong during registration.";

    if (err.name === "UserExistsError") {
      errorMessage = "⚠️ Username is already taken. Try a different one.";
    }

    res.render("auth/register", {
      error: errorMessage,
      username,
      email,
    });
  }
};

// Logout
module.exports.logoutUser = (req, res) => {
  req.logout((err) => {
    if (err) {
      console.log("Logout error:", err);
      return res.redirect("/products");
    }
    res.redirect("/auth/login");
  });
};
