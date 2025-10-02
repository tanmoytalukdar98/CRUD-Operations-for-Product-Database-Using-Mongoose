const mongoose = require("mongoose");

// Define schema with validations
const productSchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      required: [true, "Product ID is required"],
      unique: true, // ensures no two products have the same ID
    },
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "Product price is required"],
      min: [0, "Price cannot be negative"],
    },
    category: {
      type: String,
      required: [true, "Category is required"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
