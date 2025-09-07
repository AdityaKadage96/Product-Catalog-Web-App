
//---------------------------------------------------------------------------------------------------
// Import Product model
const Product = require("../models/Product");

/**
 * GET /products
 * Show all products
 */
module.exports.getAllProducts = async (req, res) => {
  try {
    //const products = await Product.find({});
    const products = await Product.find({}).populate("owner", "username"); // ✅ FIXED
   // res.render("products/index", { products });
   //res.render("products/index", { products, currentUserId:req.user ||req.user._id });
  // res.render("products/index", { products, currentUserId: req.session.userId });
  res.render("products/index", { products, currentUserId: req.user ? req.user._id.toString() : null});
  } catch (err) {
    console.error("Error fetching products:", err);
    res.status(500).send("Internal Server Error");
  }
};

// controllers/productController.js

// module.exports.getAllProducts = async (req, res) => {
//   try {
//     const products = await Product.find({});

//     console.log("All Products:", products); // ✅ Add this to verify data

//     res.render("products/index", {
//       products, // ✅ Make sure you're passing products to EJS
//     });
//   } catch (err) {
//     console.error("Error fetching products:", err);
//     res.render("products/index", {
//       products: [], // fallback to empty array if error
//     });
//   }
// };


/**
 * GET /products/new
 * Render form to create a new product
 */
module.exports.newProductForm = (req, res) => {
  res.render("products/new");
};

/**
 * POST /products
 * Create a new product
 */
// module.exports.createProduct = async (req, res) => {
//   try {
//     const newProduct = new Product(req.body.product);

//     // Handle images from multer
//     if (req.files && req.files.length > 0) {
//       newProduct.images = req.files.map(file => ({
//         url: file.path,
//         filename: file.filename
//       }));
//     }

//     await newProduct.save();
//     res.redirect("/products");
//   } catch (err) {
//     console.error("Error creating product:", err);
//     res.status(500).send("Internal Server Error");
//   }
// };

module.exports.createProduct = async (req, res) => {
  try {
     if (!req.user) {
      return res.status(401).send("Unauthorized: Please login first.");
    }
    const { name, price, description, category } = req.body;

    const images = req.files.map(file => ({
      url: `/uploads/${file.filename}`,
      filename: file.filename,
    }));

    const product = new Product({
      name,
      price,
      description,
      category,
      images,
      owner: req.user._id, // ✅ Associate with logged-in user
      //owner: req.session.userId,
    });

    await product.save();
    // res.redirect(`/products/${product._id}`);
    res.redirect('/products');
  } catch (err) {
    console.error("Error creating product:", err);
    res.status(400).send("❌ Failed to create product. Check all required fields.");
  }
};

/**
 * GET /products/:id
 * Show details of a single product
 */
module.exports.getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    //const product = await Product.findById(id);
    //const product = await Product.findById(id).populate("owner");
    const product = await Product.findById(req.params.id).populate("owner", "username");

    if (!product) return res.status(404).send("Product not found");

    //console.log(product); // Optional debug log
   // res.render("products/show", { product,currentUserId: req.user || req.session.user, });
   res.render("products/show", { product, currentUserId: req.user?._id.toString() });

  } catch (err) {
    console.error("Error fetching product:", err);
    res.status(500).send("Internal Server Error");
  }
};

/**
 * GET /products/:id/edit
 * Render edit form for a product
 */
module.exports.editProductForm = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);

    if (!product) return res.status(404).send("Product not found");
    // if (!req.user || !product.owner.equals(req.session.userId)) {
    //      return res.status(403).send("⛔ Unauthorized: You cannot edit this product.");
    //   }
    // ✅ Check logged-in user owns the product
    if (!req.user || !product.owner || !product.owner.equals(req.user._id)) {
      return res.status(403).send("⛔ Unauthorized: You can't update this product.");
    }
    res.render("products/edit", { product });
  } catch (err) {
    console.error("Error rendering edit form:", err);
    res.status(500).send("Internal Server Error");
  }
};

/**
 * PUT /products/:id
 * Update product details
 */
// module.exports.updateProduct = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const updatedProduct = await Product.findByIdAndUpdate(
//       id,
//       req.body.product,
//       { new: true }
//     );

//     if (!updatedProduct) return res.status(404).send("Product not found");

//     // Update images if new ones are uploaded
//     if (req.files && req.files.length > 0) {
//       updatedProduct.images = req.files.map(file => ({
//         url: file.path,
//         filename: file.filename
//       }));
//       await updatedProduct.save();
//     }

//     res.redirect(`/products/${id}`);
//   } catch (err) {
//     console.error("Error updating product:", err);
//     res.status(500).send("Internal Server Error");
//   }
// };

module.exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    // Find product
    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).send("Product not found");
    }

    // // Check if current logged-in user is the owner
    // if (!product.owner ||!req.user ||!product.owner.equals(req.session.user._id)) {
    //   return res.status(403).send("⛔ Unauthorized: You can't update this product.");
    // }

     // ✅ Check logged-in user owns the product
    if (!req.user || !product.owner || !product.owner.equals(req.user._id)) {
      return res.status(403).send("⛔ Unauthorized: You can't update this product.");
    }

    // Update basic fields
    product.name = req.body.name;
    product.price = req.body.price;
    product.description = req.body.description;
    product.category = req.body.category;

    // If new files are uploaded
    if (req.files && req.files.length > 0) {
      const newImages = req.files.map((file) => ({
        url: `/uploads/${file.filename}`,
        filename: file.filename,
      }));

      // You can either replace all images OR add to existing ones
      product.images = newImages;
    }

    await product.save();

    res.redirect(`/products/${product._id}`);
  } catch (err) {
    console.error("Update Product Error:", err);
    res.status(500).send("Server Error");
  }
};


/**
 * DELETE /products/:id
 * Delete a product
 */
module.exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).send("❌ Product not found");
    }

    // 🛡️ Authorization check: Only creator can delete
    // if (!product.owner.equals(req.session.userId)) {
    //   return res.status(403).send("⛔ Unauthorized: You cannot delete this product.");
    // }
    // ✅ Check logged-in user owns the product
    if (!req.user || !product.owner || !product.owner.equals(req.user._id)) {
      return res.status(403).send("⛔ Unauthorized: You can't update this product.");
    }
    await Product.findByIdAndDelete(id);
    res.redirect("/products");
  } catch (err) {
    console.error("Error deleting product:", err);
    res.status(500).send("Internal Server Error");
  }
};
