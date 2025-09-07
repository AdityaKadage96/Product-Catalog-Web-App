// // // const express = require("express");
// // // const router = express.Router();
// // // const productController = require("../controllers/productController");

// // // // Show all products
// // // router.get("/", productController.index);

// // // // Form to create new product
// // // router.get("/new", productController.renderNewForm);

// // // // Create product
// // // router.post("/", productController.createProduct);

// // // // Show one product
// // // router.get("/:id", productController.showProduct);

// // // // Form to edit product
// // // router.get("/:id/edit", productController.renderEditForm);

// // // // Update product
// // // router.put("/:id", productController.updateProduct);

// // // // Delete product
// // // router.delete("/:id", productController.deleteProduct);

// // // module.exports = router;

// // //-------------------------------------------------------------------------------
// // const express = require("express");
// // const router = express.Router();
// // const Product = require("../models/Product");
// // const methodOverride = require("method-override");
// // const mongoose=require("mongoose");
// // const upload = require("../middleware/upload"); // ✅ Add this at the top with other requires
// // const productController = require("../controllers/productController");

// // const isLoggedIn = require("../middleware/authMiddleware");

// // // Middleware to support PUT and DELETE via form
// // router.use(methodOverride("_method"));

// // // ✅ Middleware to check valid ObjectId
// // function validateObjectId(req, res, next) {
// //   const { id } = req.params;
// //   if (!mongoose.Types.ObjectId.isValid(id)) {
// //     return res.status(400).send("❌ Invalid MongoDB ID");
// //   }
// //   next();
// // }
// // //------------------------------------------------------------------------------------------
   
// // // router.get("/new", isLoggedIn, productController.newProduct);
// // // router.post("/", isLoggedIn, upload.array("images"), productController.createProduct);
// // // router.get("/:id/edit", isLoggedIn, productController.editProduct);
// // // router.put("/:id", isLoggedIn, upload.array("images"), productController.updateProduct);
// // // router.delete("/:id", isLoggedIn, productController.deleteProduct);
// // //----------------------------------------------------------------------------------------------------
// // // Public Routes
// // router.get("/", productController.getAllProducts);
// // router.get("/:id", productController.getProductById);

// // // Protected Routes
// // router.get("/new", isLoggedIn, productController.newProductForm);
// // router.post("/", isLoggedIn, productController.createProduct);
// // router.get("/:id/edit", isLoggedIn, productController.editProductForm);
// // router.post("/:id", isLoggedIn, productController.updateProduct);
// // router.post("/:id/delete", isLoggedIn, productController.deleteProduct);


// // //-------------------------------------------------------------------------------------------------------
// // // INDEX - Show all products
// // router.get("/", async (req, res) => {
// //     const products = await Product.find({});
// //     res.render("products/index", { products });
// // });

// // // NEW - Form to create new product
// // router.get("/new", (req, res) => {
// //     res.render("products/new");
// // });

// // // v1. CREATE - Add new product to DB
// // // router.post("/", async (req, res) => {
// // //     // const newProduct = new Product(req.body.product); // { name, price }
// // //     const newProduct = new Product(req.body);
// // //     await newProduct.save();
// // //     res.redirect("/products");
// // // });

// // //v2. CREATE - Add new product to DB with image upload
// // // router.post("/", upload.single("image"), async (req, res) => {
// // //   const { name, price, description, category } = req.body;
// // //   const imagePath = req.file ? `/uploads/${req.file.filename}` : "";

// // //   const newProduct = new Product({ name, price, description, image: imagePath, category });
// // //   await newProduct.save();
// // //   res.redirect("/products");
// // // });

// // //v3 POST: Create a new product with image upload
// // router.post("/", upload.single("image"), async (req, res) => {
// //   const { name, price, description, category } = req.body;

// //   if (!req.file) {
// //     return res.status(400).send("❌ Please upload an image.");
// //   }

// //   const imagePath = `/uploads/${req.file.filename}`;

// //   const newProduct = new Product({
// //     name,
// //     price,
// //     description,
// //     category,
// //     images: imagePath,
// //   });

// //   await newProduct.save();
// //   res.redirect("/products");
// // });

// // // version -4 code-
// // // For multiple files (max 5 images)
// // // router.post("/", upload.array("images", 5), async (req, res) => {
// // //   const { name, price, description, category } = req.body;

// // //   const imagePaths = req.files.map(file => `/uploads/${file.filename}`);

// // //   const newProduct = new Product({
// // //     name,
// // //     price,
// // //     description,
// // //     category,
// // //     images: imagePaths,
// // //   });

// // //   await newProduct.save();
// // //   res.redirect("/products");
// // // });
// // //version 5 
// // // router.post("/", upload.array("images", 10), async (req, res) => {
// // //   const imagePaths = req.files.map(file => "/uploads/" + file.filename);

// // //   const newProduct = new Product({
// // //     name: req.body.name,
// // //     price: req.body.price,
// // //     description: req.body.description,
// // //     category: req.body.category,
// // //     images: imagePaths,
// // //   });

// // //   await newProduct.save();
// // //   res.redirect(`/products/${newProduct._id}`);
// // // });

// // // SHOW - Show one product by ID
// // // router.get("/:id", validateObjectId, async (req, res) => {
// // //     const { id } = req.params;
// // //     const product = await Product.findById(id);
// // //     res.render("products/show", { product });
// // // });

// // router.get("/:id", async (req, res) => {
// //   try {
// //     const product = await Product.findById(req.params.id);
// //     if (!product) {
// //       return res.status(404).send("Product not found");
// //     }

// //     res.render("products/show", { product }); // ✅ important
// //   } catch (err) {
// //     console.error(err);
// //     res.status(500).send("Server Error");
// //   }
// // });

// // // EDIT - Form to edit product
// // router.get("/:id/edit", async (req, res) => {
// //     const { id } = req.params;
// //     const product = await Product.findById(id);
// //     res.render("products/edit", { product });
// // });

// // // UPDATE - Save changes
// // // router.put("/:id", async (req, res) => {
// // //     const { id } = req.params;
// // //     // await Product.findByIdAndUpdate(id, req.body.product);
// // //     await Product.findByIdAndUpdate(id, req.body);
// // //     res.redirect(`/products/${id}`);
// // // });

// // router.put("/:id", upload.single("image"), async (req, res) => {
// //   const { name, price, description, category } = req.body;
// //   const product = await Product.findById(req.params.id);

// //   if (!product) return res.status(404).send("Product not found");

// //   product.name = name;
// //   product.price = price;
// //   product.description = description;
// //   product.category = category;

// //   if (req.file) {
// //     product.image = `/uploads/${req.file.filename}`;
// //   }

// //   await product.save();
// //   res.redirect("/products");
// // });


// // // DELETE - Remove product
// // router.delete("/:id", async (req, res) => {
// //     const { id } = req.params;
// //     await Product.findByIdAndDelete(id);
// //     res.redirect("/products");
// // });

// // module.exports = router;
// //---------------------------------------------------------------------------------------

// const express = require("express");
// const router = express.Router();
// const mongoose = require("mongoose");
// const methodOverride = require("method-override");
// const upload = require("../middleware/upload");
// const productController = require("../controllers/productController");
// const isLoggedIn = require("../middleware/authMiddleware");

// // Support PUT and DELETE via method override
// router.use(methodOverride("_method"));

// // Validate MongoDB ID
// function validateObjectId(req, res, next) {
//   const { id } = req.params;
//   if (!mongoose.Types.ObjectId.isValid(id)) {
//     return res.status(400).send("❌ Invalid MongoDB ID");
//   }
//   next();
// }

// // // Public Routes
// // router.get("/", productController.getAllProducts); // Show all
// // router.get("/:id", validateObjectId, productController.getProductById); // Show one

// // // Protected Routes
// // router.get("/new", isLoggedIn, productController.newProductForm); // Form to create
// // router.post("/", isLoggedIn, upload.array("images", 5), productController.createProduct); // Create
// // router.get("/:id/edit", isLoggedIn, validateObjectId, productController.editProductForm); // Edit form
// // router.put("/:id", isLoggedIn, upload.array("images", 5), validateObjectId, productController.updateProduct); // Update
// // router.delete("/:id", isLoggedIn, validateObjectId, productController.deleteProduct); // Delete
// //---------------------------------------------------------------------------------------------------
// // Correct Order

// // Public Routes
// // router.get("/", async (req, res) => {
// //   try {
// //     const products = await Product.find({});
// //     res.render("products/index", { products });
// //   } catch (err) {
// //     console.error(err);
// //     res.status(500).send("Server Error");
// //   }
// // });

// //router.get("/", productController.getAllProducts);
// router.get("/",isLoggedIn, productController.getAllProducts);
// // ✅ Place this BEFORE `/:id`
// router.get("/new", isLoggedIn, productController.newProductForm);

// // POST /products - Create a new product
// router.post("/", isLoggedIn, upload.array("images", 5), productController.createProduct);

// // Routes with :id
// router.get("/:id", validateObjectId, productController.getProductById);

// // Protected routes with :id
// router.get("/:id/edit", isLoggedIn, validateObjectId, productController.editProductForm);
// router.put("/:id", isLoggedIn, upload.array("images", 5), validateObjectId, productController.updateProduct);
// router.delete("/:id", isLoggedIn, validateObjectId, productController.deleteProduct);

// module.exports = router;


//--------------------------------------------------------------------------------------------------------------------------

const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const upload = require("../middleware/upload");
const productController = require("../controllers/productController");
const { isLoggedIn, isOwner } = require("../middleware/authMiddleware"); // ✅ Destructured both

// Enable PUT & DELETE in forms via ?_method
router.use(methodOverride("_method"));

// ✅ Validate MongoDB ID middleware
function validateObjectId(req, res, next) {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).send("❌ Invalid MongoDB ID");
  }
  next();
}

// ✅ Public Routes
router.get("/", productController.getAllProducts); // Anyone can view all products
// ✅ New route must come before /:id
router.get("/new", isLoggedIn, productController.newProductForm); // FIXED

router.get("/:id", validateObjectId, productController.getProductById); // Anyone can view single product

// ✅ Protected Routes (logged in)
// router.get("/new", isLoggedIn, productController.newProductForm); // New product form
router.post("/", isLoggedIn, upload.array("images", 5), productController.createProduct); // Create

// ✅ Owner-Protected Routes
router.get("/:id/edit", isLoggedIn, validateObjectId, isOwner, productController.editProductForm); // Edit form
router.put("/:id", isLoggedIn, validateObjectId, isOwner, upload.array("images", 5), productController.updateProduct); // Update
router.delete("/:id", isLoggedIn, validateObjectId, isOwner, productController.deleteProduct); // Delete

module.exports = router;
