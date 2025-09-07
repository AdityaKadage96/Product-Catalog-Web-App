// const mongoose = require("mongoose");

// const productSchema = new mongoose.Schema({
//   name: String,
//   price: Number,
//   description: String,
//   images: [
//     {
//       url: String,
//       // filename: String,
//     },
//   ],
//   category: String
// });

// module.exports = mongoose.model("Product", productSchema);
//-----------------------------------------------------------------------
const mongoose = require("mongoose");

// const productSchema = new mongoose.Schema({
//   name: String,
//   price: Number,
//   description: String,
//   category: String,
//   images: [
//     {
//       url: String,
//       filename: String,
//     },
//   ],
// });

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String, required: true },
  category: { type: String },
  images: [
    {
      url: String,
      filename: String,
    },
  ],
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", // this refers to the User model
    required: true
  },
});


module.exports = mongoose.model("Product", productSchema);
