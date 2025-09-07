// // app.js

// if (process.env.NODE_ENV !== "production") {
//   require("dotenv").config(); // Load .env file values into process.env
// }

// const express = require("express");
// const app = express();
// const mongoose = require("mongoose");
// const methodOverride = require("method-override");
// const session = require("express-session");
// const flash = require("connect-flash");
// const productRoutes = require("./routes/productRoutes");
// const MongoStore = require("connect-mongo");
// // DB connection
// mongoose.connect("mongodb://127.0.0.1:27017/productCatalog")
//   .then(() => console.log("MongoDB connected"))
//   .catch((err) => console.log(err));

// // Middleware
// app.set("view engine", "ejs");
// app.use(express.urlencoded({ extended: true }));
// app.use(methodOverride("_method"));
// app.use(express.static("public"));

// // const sessionOptions = {
// //   secret: "supersecret",
// //   resave: false,
// //   saveUninitialized: true,
// // };

// // ✅ Updated session setup with MongoDB store
// const sessionOptions = {
//   secret: "supersecret",
//   resave: false,
//   saveUninitialized: false,
//   store: MongoStore.create({
//     mongoUrl: "mongodb://127.0.0.1:27017/productCatalog",
//     collectionName: "sessions"
//   }),
//   cookie: {
//     maxAge: 1000 * 60 * 60 * 24 // 1 day
//   }
// };

// // ✅ Make session accessible in all EJS views
// app.use((req, res, next) => {
//   res.locals.session = req.session;
//   next();
// });
// app.use(session(sessionOptions));
// app.use(flash());

// // Flash middleware to send to views
// app.use((req, res, next) => {
//   res.locals.success = req.flash("success");
//   res.locals.error = req.flash("error");
//   next();
// });

// // Routes
// app.use("/products", productRoutes);

// // Home Route
// app.get("/", (req, res) => {
//   res.redirect("/products");
// });
// // app.get("/", (req, res) => {
// //   res.send("Welcome to Product Catalog App");
// // });

// // Server Start
// app.listen(3000, () => {
//   console.log("Server running on http://localhost:3000");
// });

//--------------------------------------version 2----------------------------------------------
// app.js

// if (process.env.NODE_ENV !== "production") {
//   require("dotenv").config(); // Load .env values into process.env
// }

// const express = require("express");
// const app = express();
// const mongoose = require("mongoose");
// const methodOverride = require("method-override");
// const session = require("express-session");
// const flash = require("connect-flash");
// const MongoStore = require("connect-mongo");
// const path=require("path");

// const productRoutes = require("./routes/productRoutes");
// const authRoutes = require("./routes/authRoutes");

// // ✅ MongoDB Connection
// mongoose.connect("mongodb://127.0.0.1:27017/productCatalog")
//   .then(() => console.log("✅ MongoDB connected"))
//   .catch((err) => console.log("❌ MongoDB connection error:", err));

// // ✅ Express & Middleware
// app.set("view engine", "ejs");
// app.use(express.urlencoded({ extended: true }));
// app.use(methodOverride("_method"));
// //app.use(express.static("public"));
// // ✅ For serving public files
// app.use(express.static(path.join(__dirname, "public")));



// // ✅ Session setup using MongoDB as session store
// const sessionOptions = {
//   secret: "supersecret", // You can use process.env.SESSION_SECRET instead
//   resave: false,
//   saveUninitialized: false,
//   store: MongoStore.create({
//     mongoUrl: "mongodb://127.0.0.1:27017/productCatalog",
//     collectionName: "sessions"
//   }),
//   cookie: {
//     maxAge: 1000 * 60 * 60 * 24 // 1 day
//   }
// };
// app.use(session(sessionOptions));
// app.use(express.json());

// // ✅ Flash middleware (for success/error messages)
// app.use(flash());

// // ✅ Make session & flash messages available in all views
// app.use((req, res, next) => {
//   res.locals.session = req.session;
//   res.locals.success = req.flash("success");
//   res.locals.error = req.flash("error");
//   next();
// });

// // ✅ Routes
// app.use("/", authRoutes);
// app.use("/products", productRoutes);
// // app.use("/auth", authRoutes); // for login, register, logout

// // ✅ Home route
// app.get("/", (req, res) => {
//   res.redirect("/products");
// });
// // app.get("/", (req, res) => {
// //   res.render("index"); // make sure you have views/home.ejs
// // });
// // app.get("/", (req, res) => {
// //   res.redirect("/login");
// // });
//----------------------------------updated code-------------------------------------------------------------------------------

// // 1. Load env
// if (process.env.NODE_ENV !== "production") {
//   require("dotenv").config();
// }

// // 2. Imports
// const express = require("express");
// const app = express();
// const mongoose = require("mongoose");
// const methodOverride = require("method-override");
// const session = require("express-session");
// const flash = require("connect-flash");
// const MongoStore = require("connect-mongo");
// const path = require("path");

// // Routes
// const productRoutes = require("./routes/productRoutes");
// const authRoutes = require("./routes/authRoutes");

// // 3. DB Connection
// mongoose.connect("mongodb://127.0.0.1:27017/productCatalog")
//   .then(() => console.log("✅ MongoDB connected"))
//   .catch(err => console.log("❌ MongoDB connection error:", err));

// // 4. Middleware
// app.set("view engine", "ejs");
// app.use(express.urlencoded({ extended: true }));
// app.use(express.json());
// app.use(methodOverride("_method"));
// app.use(express.static(path.join(__dirname, "public")));

// // 5. Session
// app.use(session({
//   secret: "supersecret",
//   resave: false,
//   saveUninitialized: false,
//   store: MongoStore.create({
//     mongoUrl: "mongodb://127.0.0.1:27017/productCatalog",
//     collectionName: "sessions"
//   }),
//   cookie: {
//     maxAge: 1000 * 60 * 60 * 24
//   }
// }));

// // 6. Flash & Global vars
// app.use(flash());
// app.use((req, res, next) => {
//   res.locals.session = req.session;
//   res.locals.success = req.flash("success");
//   res.locals.error = req.flash("error");
//   next();
// });

// // 7. Routes
// app.use("/", authRoutes); // so that /login, /register, /logout work
// app.use("/products", productRoutes);

// // 8. Home redirect
// app.get("/", (req, res) => {
//   res.redirect("/products");
// });


// // ✅ Server Start
// app.listen(3000, () => {
//   console.log("🚀 Server running at http://localhost:3000");
// });
//-------------------------------version updated--------------------------------------

// ✅ app.js

if (process.env.NODE_ENV !== "production") {
  require("dotenv").config(); // Load .env values into process.env
}

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const session = require("express-session");
const flash = require("connect-flash");
const MongoStore = require("connect-mongo");
const path = require("path");
const setUser = require('./middleware/setUser');
// ⬇️ Models and Routes
const User = require("./models/User"); 
const productRoutes = require("./routes/productRoutes");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
// ⬇️ Passport-related imports
const passport = require("passport");
const LocalStrategy = require("passport-local");

// ✅ MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/productCatalog")
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.log("❌ MongoDB connection error:", err));

// ✅ Express & Middleware
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());

// ✅ Session setup using MongoDB as session store
const sessionOptions = {
  secret: "supersecret", // Use process.env.SESSION_SECRET in production
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: "mongodb://127.0.0.1:27017/productCatalog",
    collectionName: "sessions"
  }),
  cookie: {
    maxAge: 1000 * 60 * 60 * 24 // 1 day
  }
};
app.use(session(sessionOptions));
 

// ✅ Flash middleware
app.use(flash());

// Passport config (load strategy setup)
require("./config/passportConfig")(passport); 

// ✅ 🔑 Passport initialization (PLACE THIS HERE)
app.use(passport.initialize());
app.use(passport.session());
//passport.use(new LocalStrategy(User.authenticate()));
// Automatically uses the correct strategy
passport.use(User.createStrategy());

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// ✅ Make session & flash messages available in all views
app.use((req, res, next) => {
  res.locals.session = req.session;
  //res.locals.currentUser = req.user;
  //res.locals.currentUserId = req.session.userId;
  res.locals.currentUserId = req.user ? req.user._id.toString() : null;
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  next();
});

// ✅ Routes
app.use(setUser);

app.use("/", userRoutes);
app.use("/auth", authRoutes);
app.use("/products", productRoutes);
//app.use("/auth", authRoutes); // Login, Register, Logout

// ✅ Home Route
app.get("/", (req, res) => {
  res.redirect("/products");
});

// ✅ Start the Server
app.listen(3000, () => {
  console.log("🚀 Server running at http://localhost:3000");
});
