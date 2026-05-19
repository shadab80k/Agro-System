const mongoose = require('mongoose');

const DigitalFunnelSchema = new mongoose.Schema({
  campaign_id: { type: String, required: true },
  week_start_date: { type: Date, required: true },
  social_post_impression: { type: Number, required: true },
  landing_page_visits: { type: Number, required: true },
  lead_form_submission: { type: Number, required: true },
  campaign_crop: { type: String, required: true },
  campaign_product: { type: String, required: true }
});

module.exports = mongoose.model('DigitalFunnel', DigitalFunnelSchema);
