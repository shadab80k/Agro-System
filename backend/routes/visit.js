const express = require('express');
const router = express.Router();
const { GoogleGenAI } = require('@google/genai');

const Retailer = require('../models/Retailer');
const RetailerInventoryWeekly = require('../models/RetailerInventoryWeekly');
const RetailerPos = require('../models/RetailerPos');
const RetailerVisitLog = require('../models/RetailerVisitLog');

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || 'MOCK_API_KEY' });

// GET /api/profile360/:retailerId
// Passes specific retailer history to the LLM and returns AI Next Best Action
router.get('/profile360/:retailerId', async (req, res) => {
  try {
    const { retailerId } = req.params;

    const retailer = await Retailer.findOne({ retailer_id: retailerId });
    if (!retailer) return res.status(404).json({ success: false, message: 'Retailer not found' });

    // Fetch history (Inventory and POS)
    const inventory = await RetailerInventoryWeekly.find({ retailer_id: retailerId })
      .sort({ week_end_date: -1 }).limit(10);
    const pos = await RetailerPos.find({ retailer_id: retailerId })
      .sort({ transaction_date: -1 }).limit(10);

    const prompt = `
      You are an expert Agronomic AI Co-pilot for Syngenta.
      I will provide you with the history for Retailer ${retailerId} in ${retailer.district}, ${retailer.state}.
      
      Inventory Snapshot: ${JSON.stringify(inventory.map(i => ({ sku: i.sku_name, qty: i.sku_qty })))}
      Recent Sales: ${JSON.stringify(pos.map(p => ({ sku: p.sku_name, qty: p.sku_qty, date: p.transaction_date })))}
      
      Your task is to provide the "Next Best Action" for the sales rep visiting this retailer today.
      Return EXACTLY a JSON object with this exact structure (no markdown, no backticks):
      {
        "pitchProduct": "string (the primary product to pitch)",
        "promoMechanic": "string (a promotional mechanic or scheme)",
        "agronomicAdvice": "string (agronomic advice relevant to the region or product)",
        "explainableWhy": "string (explaining why you are recommending this action)"
      }
    `;

    let aiResponseText = '';

    if (process.env.GEMINI_API_KEY) {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json'
        }
      });
      aiResponseText = response.text;
    } else {
      // Mock response if no API key is provided yet
      const mockResult = {
        pitchProduct: "Amistar Top",
        promoMechanic: "Buy 10 Get 1 Free scheme active till month-end",
        agronomicAdvice: "NDVI indicates early stress. Apply foliar spray.",
        explainableWhy: "Based on: Low inventory (25%), recent high sales of fungicides, and weather forecast."
      };
      aiResponseText = JSON.stringify(mockResult);
    }

    let nextBestAction = {};
    try {
      const cleanJson = aiResponseText.replace(/```json/g, '').replace(/```/g, '').trim();
      nextBestAction = JSON.parse(cleanJson);
    } catch (e) {
      console.error("Failed to parse LLM JSON", e);
      nextBestAction = { error: "Failed to parse AI response" };
    }

    res.json({
      success: true,
      data: {
        retailer,
        nextBestAction
      }
    });

  } catch (error) {
    console.error('Error in Profile360 API:', error);
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
});

// POST /api/visit-logger
// Accepts payload and saves to MongoDB VisitLog collection to demonstrate Outcome Learning
router.post('/logger', async (req, res) => {
  try {
    const { repId, territoryId, visitTehsil, isClosed, outcomes, competitorActivity, productRecommended } = req.body;

    // Based on the data dictionary for RetailerVisitLog:
    // rep_id, visit_date, territory_id, visit_tehsil, visit_type, product_recommended

    // We enhance it slightly by mapping the frontend outcomes, but strictly saving what the DB allows
    // If the frontend sends more details, we could store them in a JSON string or extend the schema,
    // but the prompt strictly says "strictly following DATA_DICTIONARY.md".
    // We will map it to the exact schema properties.

    const newVisitLog = new RetailerVisitLog({
      rep_id: repId || 'UNKNOWN_REP',
      visit_date: new Date(),
      territory_id: territoryId || 'UNKNOWN_TERRITORY',
      visit_tehsil: visitTehsil || 'UNKNOWN_TEHSIL',
      visit_type: isClosed ? 'shop_closed' : 'retailer meeting',
      product_recommended: productRecommended || (outcomes ? 'Various (from outcomes)' : 'None')
    });

    await newVisitLog.save();

    res.json({ success: true, message: 'Visit logged successfully', data: newVisitLog });

  } catch (error) {
    console.error('Error in Visit Logger API:', error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});

module.exports = router;
