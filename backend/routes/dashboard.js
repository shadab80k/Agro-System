const express = require('express');
const router = express.Router();
const RetailerInventoryWeekly = require('../models/RetailerInventoryWeekly');
const Retailer = require('../models/Retailer');
const RepTerritory = require('../models/RepTerritory');

// GET /api/dashboard/:repId
// Returns gamified daily targets, mock weather context, and a top urgent alerts feed
router.get('/:repId', async (req, res) => {
  try {
    const { repId } = req.params;

    // 1. Mock Gamified Daily Targets (In a real app, this would be computed from past performance)
    const dailyTarget = {
      visits: { current: 3, target: 10 },
      orders: { current: 1, target: 5 },
      revenue: { current: 15000, target: 80000 },
      streak: 5,
      points: 1250,
      rank: 'Gold Level'
    };

    // 2. Mock Weather Context
    const weather = {
      temp: 34,
      condition: 'Sunny',
      humidity: 45,
      advisory: 'High temperature. Suggest early morning or late afternoon field visits.'
    };

    // 3. Generate Anomaly Alerts based on actual DB logic
    // Find territories for the rep
    const territories = await RepTerritory.find({ rep_id: repId });
    const territoryIds = territories.map(t => t.territory_id);

    // Find retailers in those territories
    const retailers = await Retailer.find({ territory_id: { $in: territoryIds } });
    const retailerIds = retailers.map(r => r.retailer_id);

    // Find critical inventory alerts (e.g., out of stock or low stock)
    // Here we find the most recent week data for this rep's retailers
    const lowInventoryAlerts = await RetailerInventoryWeekly.find({
      retailer_id: { $in: retailerIds },
      sku_qty: { $lt: 5 } // Arbitrary threshold for low/out of stock
    }).limit(3);

    const alerts = lowInventoryAlerts.map(inv => ({
      type: 'inventory',
      severity: inv.sku_qty === 0 ? 'high' : 'medium',
      title: `Stock Alert: ${inv.sku_name}`,
      description: `${inv.sku_name} is ${inv.sku_qty === 0 ? 'Out of Stock' : 'running critically low'} at Retailer ${inv.retailer_id}`,
      retailer_id: inv.retailer_id
    }));
    
    // Add a mock demand spike anomaly just to show variety
    alerts.push({
      type: 'demand_spike',
      severity: 'high',
      title: 'Sudden Demand Spike',
      description: 'Unusual spike in fungicide demand reported in your adjacent territories.',
    });

    res.json({
      success: true,
      data: {
        dailyTarget,
        weather,
        alerts
      }
    });

  } catch (error) {
    console.error('Error in Dashboard API:', error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});

module.exports = router;
