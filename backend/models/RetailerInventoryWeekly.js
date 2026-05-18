const mongoose = require('mongoose');

const RetailerInventoryWeeklySchema = new mongoose.Schema({
  retailer_id: { type: String, required: true },
  sku_id: { type: String, required: true },
  sku_name: { type: String, required: true },
  sku_qty: { type: Number, required: true },
  week_end_date: { type: Date, required: true },
});

module.exports = mongoose.model('RetailerInventoryWeekly', RetailerInventoryWeeklySchema);
