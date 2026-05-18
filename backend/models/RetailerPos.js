const mongoose = require('mongoose');

const RetailerPosSchema = new mongoose.Schema({
  retailer_id: { type: String, required: true },
  transaction_id: { type: String, required: true },
  sku_id: { type: String, required: true },
  sku_name: { type: String, required: true },
  sku_qty: { type: Number, required: true },
  sku_price: { type: Number, required: true },
  transaction_date: { type: Date, required: true },
});

module.exports = mongoose.model('RetailerPos', RetailerPosSchema);
