// const express = require("express");
// const router = express.Router();
// const authController = require("../controllers/authController");

// router.get("/login", authController.getLogin);
// router.post("/login", authController.postLogin);
// router.get("/logout", authController.logout);

// module.exports = router;
//----------------------------------------------------------------------------------------

// const express = require("express");
// const router = express.Router();
// const authController = require("../controllers/authController");

// // Show register form
// router.get("/register", authController.renderRegisterForm);

// // Handle register
// router.post("/register", authController.registerUser);

// // Show login form
// router.get("/login", authController.renderLoginForm);

// // Handle login
// router.post("/login", authController.loginUser);

// // Handle logout
// router.get("/logout", authController.logoutUser);

// module.exports = router;
//----------------------------------------------------------------------------------
// const express = require("express");
// const router = express.Router();
// const authController = require("../controllers/authController");

// router.get("/login", authController.showLoginForm);
// router.post("/login", authController.login);
// router.get("/register", authController.showRegisterForm);
// router.post("/register", authController.register);
// router.get("/logout", authController.logout);

// module.exports = router;
//------------------------------------------------------------------------------------
const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

// Show login form
router.get("/login", authController.renderLoginForm);

// Handle login logic
router.post("/login", authController.loginUser);

// Show register form
router.get("/register", authController.renderRegisterForm);

// routes/authRoutes.js
//router.get("/register", authController.showRegisterForm);


// Handle registration logic
router.post("/register", authController.registerUser);

// Handle logout
router.get("/logout", authController.logoutUser);

module.exports = router;

