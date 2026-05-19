const mongoose = require('mongoose');

const GrowerSchema = new mongoose.Schema({
  grower_id: { type: String, required: true, unique: true },
  state: { type: String, required: true },
  district: { type: String, required: true },
  tehsil: { type: String, required: true },
  language: { type: String },
  device_type: { type: String },
  grower_age: { type: Number },
  gender: { type: String },
  grower_crop_calendar: { type: String }, // Stored as raw string or JSON representation
  product_scan: { type: Boolean, default: false },
  product_name: { type: String },
  product_scan_datetime: { type: Date },
  grower_farm_size: { type: Number },
  offline_campaign_attended: { type: Boolean, default: false },
  campaign_attendance_date: { type: Date }
});

module.exports = mongoose.model('Grower', GrowerSchema);
