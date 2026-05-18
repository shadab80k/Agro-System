const express = require('express');
const router = express.Router();
const RepTerritory = require('../models/RepTerritory');
const Retailer = require('../models/Retailer');

// GET /api/sync/:repId
// Returns initial offline payload (territory list, basic profiles)
router.get('/:repId', async (req, res) => {
  try {
    const { repId } = req.params;

    // 1. Fetch Rep's Territories
    const territories = await RepTerritory.find({ rep_id: repId });

    if (!territories.length) {
      return res.status(404).json({ success: false, message: 'Rep not found or no territories assigned.' });
    }

    const territoryIds = territories.map(t => t.territory_id);

    // 2. Fetch Retailers in those territories
    const retailers = await Retailer.find({ territory_id: { $in: territoryIds } });

    // Combine payload for Offline-First capability
    const payload = {
      repId,
      territories,
      retailers,
      syncTimestamp: new Date().toISOString()
    };

    res.json({ success: true, data: payload });
  } catch (error) {
    console.error('Error in Sync API:', error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});

module.exports = router;
