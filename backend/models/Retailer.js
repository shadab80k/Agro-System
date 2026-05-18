const mongoose = require('mongoose');

const RetailerSchema = new mongoose.Schema({
  retailer_id: { type: String, required: true },
  territory_id: { type: String, required: true },
  state: { type: String, required: true },
  district: { type: String, required: true },
  tehsil: { type: String, required: true },
});

module.exports = mongoose.model('Retailer', RetailerSchema);
