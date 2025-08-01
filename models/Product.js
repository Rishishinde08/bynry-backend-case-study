const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  sku: { type: String, required: true, unique: true },
  price: { type: Number, required: true },
  productType: { type: String, enum: ['regular', 'bundle'], default: 'regular' },
  bundleItems: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
  threshold: { type: Number, default: 10 } // stock alert threshold
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
