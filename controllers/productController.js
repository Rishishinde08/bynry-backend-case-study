const Product = require('../models/Product');
const Inventory = require('../models/Inventory');

exports.createProduct = async (req, res) => {
  try {
    const { name, sku, price, warehouse_id, initial_quantity } = req.body;

    // Validate input
    if (!name || !sku || !price || !warehouse_id || initial_quantity == null) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Check for unique SKU
    const existingProduct = await Product.findOne({ sku });
    if (existingProduct) {
      return res.status(409).json({ message: "SKU must be unique" });
    }

    // Create product
    const product = await Product.create({ name, sku, price });

    // Create inventory
    const inventory = await Inventory.create({
      product: product._id,
      warehouse: warehouse_id,
      quantity: initial_quantity
    });

    return res.status(201).json({
      message: "Product created",
      product_id: product._id
    });
  } catch (error) {
    console.error("Error creating product:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
