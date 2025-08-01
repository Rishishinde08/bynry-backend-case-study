const mongoose = require('mongoose');

const companySchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String },
  warehouses: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Warehouse' }]
});

module.exports = mongoose.model('Company', companySchema);
