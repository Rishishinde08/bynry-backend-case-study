const Product = require('../models/Product');
const Company = require('../models/Company');
const Warehouse = require('../models/Warehouse');
const Inventory = require('../models/Inventory');
const Supplier = require('../models/Supplier');
const Sale = require('../models/Sale');
const mongoose = require('mongoose');

const calculateDaysUntilStockout = async (productId) => {
  try {
    const sales = await Sale.find({ product: productId }).sort({ date: -1 });

    if (sales.length < 3) return null; // Not enough data

    const recentSales = sales.slice(0, 3);
    const totalQty = recentSales.reduce((sum, s) => sum + s.quantity, 0);
    const avgDailySales = totalQty / 3;

    if (avgDailySales === 0) return null;

    const latestInventory = await Inventory.findOne({ product: productId }).sort({ quantity: -1 });
    if (!latestInventory) return null;
    
    return Math.floor(latestInventory.quantity / avgDailySales);
  } catch (error) {
    console.error('Error calculating days until stockout:', error);
    return null;
  }
};

exports.getLowStockAlerts = async (req, res) => {
  try {
    const { company_id } = req.params;

    // Validate company_id
    if (!company_id) {
      return res.status(400).json({ message: "Company ID is required" });
    }

    // Validate ObjectId format
    if (!mongoose.Types.ObjectId.isValid(company_id)) {
      return res.status(400).json({ message: "Invalid Company ID format" });
    }

    // Check if company exists
    const company = await Company.findById(company_id);
    if (!company) {
      return res.status(404).json({ message: "Company not found" });
    }

    // Get all warehouses of the company
    const warehouses = await Warehouse.find({ company: company_id });
    
    if (warehouses.length === 0) {
      return res.json({
        alerts: [],
        total_alerts: 0,
        message: "No warehouses found for this company"
      });
    }

    const alerts = [];

    for (const warehouse of warehouses) {
      try {
        const inventories = await Inventory.find({ warehouse: warehouse._id }).populate('product');

        for (const inv of inventories) {
          try {
            const { product, quantity } = inv;

            // Check if product exists and has threshold
            if (!product || typeof product.threshold === 'undefined') {
              console.log(`Product or threshold missing for inventory: ${inv._id}`);
              continue;
            }

            if (quantity < product.threshold) {
              const supplier = await Supplier.findOne({ products: product._id });

              const days_until_stockout = await calculateDaysUntilStockout(product._id);

              alerts.push({
                product_id: product._id,
                product_name: product.name,
                sku: product.sku,
                warehouse_id: warehouse._id,
                warehouse_name: warehouse.name,
                current_stock: quantity,
                threshold: product.threshold,
                days_until_stockout: days_until_stockout ?? "N/A",
                supplier: supplier
                  ? {
                      id: supplier._id,
                      name: supplier.name,
                      contact_email: supplier.contact_email
                    }
                  : null
              });
            }
          } catch (invError) {
            console.error(`Error processing inventory ${inv._id}:`, invError);
            continue;
          }
        }
      } catch (warehouseError) {
        console.error(`Error processing warehouse ${warehouse._id}:`, warehouseError);
        continue;
      }
    }

    return res.json({
      alerts,
      total_alerts: alerts.length
    });
  } catch (error) {
    console.error("Low-stock alert error:", error);
    return res.status(500).json({ 
      message: "Server error", 
      error: error.message 
    });
  }
};
