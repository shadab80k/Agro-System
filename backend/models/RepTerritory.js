const mongoose = require('mongoose');

const RepTerritorySchema = new mongoose.Schema({
  rep_id: { type: String, required: true },
  territory_id: { type: String, required: true },
  territory_name: { type: String, required: true },
  state: { type: String, required: true },
  district: { type: String, required: true },
  tehsil_list: { type: [String], required: true },
});

module.exports = mongoose.model('RepTerritory', RepTerritorySchema);
