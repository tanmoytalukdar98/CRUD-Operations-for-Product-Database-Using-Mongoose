const express = require("express");
const Product = require("../models/Product");
const router = express.Router();

// ➕ Create Product
router.post("/", async (req, res) => {
  try {
    const product = await Product.create(req.body);
    const { _id, __v, createdAt, updatedAt, ...cleaned } = product.toObject();
    res.status(201).json({ success: true, product: cleaned });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// 📖 Get All Products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    const cleanedProducts = products.map(p => {
      const { _id, __v, createdAt, updatedAt, ...cleaned } = p.toObject();
      return cleaned;
    });
    res.json({ success: true, products: cleanedProducts });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ✏️ Full Update Product by ID (PUT)
router.put("/:id", async (req, res) => {
  try {
    const product = await Product.findOneAndUpdate(
      { id: req.params.id },
      req.body,
      { new: true, runValidators: true }
    );
    if (!product) return res.status(404).json({ success: false, error: "Product not found" });
    const { _id, __v, createdAt, updatedAt, ...cleaned } = product.toObject();
    res.json({ success: true, product: cleaned });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// ✏️ Partial Update Product by ID (PATCH)
router.patch("/:id", async (req, res) => {
  try {
    const product = await Product.findOneAndUpdate(
      { id: req.params.id },
      req.body,
      { new: true, runValidators: true }
    );
    if (!product) return res.status(404).json({ success: false, error: "Product not found" });
    const { _id, __v, createdAt, updatedAt, ...cleaned } = product.toObject();
    res.json({ success: true, product: cleaned });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// ❌ Delete Product by ID
router.delete("/:id", async (req, res) => {
  try {
    const product = await Product.findOneAndDelete({ id: req.params.id });
    if (!product) return res.status(404).json({ success: false, error: "Product not found" });
    res.json({ success: true, message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
