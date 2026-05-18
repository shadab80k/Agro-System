const mongoose = require('mongoose');

const RetailerVisitLogSchema = new mongoose.Schema({
  rep_id: { type: String, required: true },
  visit_date: { type: Date, required: true },
  territory_id: { type: String, required: true },
  visit_tehsil: { type: String, required: true },
  visit_type: { type: String, required: true },
  product_recommended: { type: String },
});

module.exports = mongoose.model('RetailerVisitLog', RetailerVisitLogSchema);
