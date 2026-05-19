const mongoose = require('mongoose');

const WhatsAppLogSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  campaign_product: { type: String, required: true },
  campaign_crop: { type: String, required: true },
  grower_id: { type: String, required: true },
  message_sent_date: { type: Date, required: true },
  delivered_status: { type: Boolean, default: false },
  opened_status: { type: Boolean, default: false },
  clicked_status: { type: Boolean, default: false }
});

module.exports = mongoose.model('WhatsAppLog', WhatsAppLogSchema);
