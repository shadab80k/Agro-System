const express = require('express');
const router = express.Router();
const { GoogleGenAI } = require('@google/genai');

const RepTerritory = require('../models/RepTerritory');
const Retailer = require('../models/Retailer');
const RetailerInventoryWeekly = require('../models/RetailerInventoryWeekly');
const RetailerPos = require('../models/RetailerPos');

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || 'MOCK_API_KEY' });

// GET /api/dynamic-route/:repId
// Fetches data, feeds to LLM, returns AI prioritized JSON array of visits
router.get('/:repId', async (req, res) => {
  try {
    const { repId } = req.params;

    // 1. Fetch Rep's Territories & Retailers
    const territories = await RepTerritory.find({ rep_id: repId });
    const territoryIds = territories.map(t => t.territory_id);
    const retailers = await Retailer.find({ territory_id: { $in: territoryIds } });
    const retailerIds = retailers.map(r => r.retailer_id);

    // Limit to 15 retailers for performance/context-window during hackathon demo
    const targetRetailers = retailers.slice(0, 15);
    const targetRetailerIds = targetRetailers.map(r => r.retailer_id);

    // 2. Fetch context data (Inventory and POS)
    const inventory = await RetailerInventoryWeekly.find({ 
      retailer_id: { $in: targetRetailerIds }
    }).sort({ week_end_date: -1 }).limit(50); // Get latest inventory records

    const pos = await RetailerPos.find({ 
      retailer_id: { $in: targetRetailerIds } 
    }).sort({ transaction_date: -1 }).limit(50);

    // Prepare context for LLM
    const contextData = targetRetailers.map(r => {
      const rInv = inventory.filter(i => i.retailer_id === r.retailer_id);
      const rPos = pos.filter(p => p.retailer_id === r.retailer_id);
      return {
        retailer_id: r.retailer_id,
        district: r.district,
        tehsil: r.tehsil,
        inventory_snapshot: rInv.map(i => ({ sku: i.sku_name, qty: i.sku_qty })),
        recent_sales: rPos.length
      };
    });

    const prompt = `
      You are an expert Agronomic Sales AI Co-pilot for Syngenta.
      I will provide you with a list of retailers and their current inventory and recent sales activity.
      
      Your task is to prioritize which retailers the sales rep should visit today.
      Return EXACTLY a JSON array of objects. Do not include markdown formatting or backticks.
      
      Each object MUST have the following structure:
      {
        "retailer_id": "string",
        "priority_score": number (1-100),
        "explainableWhy": "string explaining exactly why this visit is recommended (e.g. 'Heavy rain predicted, Miravis Duo inventory is critically low')"
      }
      
      Prioritize based on low inventory (qty < 5), high recent sales, or general strategic importance.
      Return the top 5 highest priority visits.

      Data:
      ${JSON.stringify(contextData)}
    `;

    // 3. Call LLM (using gemini-2.5-flash as it's fast and standard)
    // Note: If GEMINI_API_KEY is not set, we will return a mock response for the hackathon prototype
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
      const mockResult = targetRetailers.slice(0, 5).map((r, idx) => ({
        retailer_id: r.retailer_id,
        priority_score: 95 - (idx * 5),
        explainableWhy: `Simulated AI insight: Inventory of key products is dropping fast at this location in ${r.district}. Immediate restock recommended.`
      }));
      aiResponseText = JSON.stringify(mockResult);
    }

    // Parse the AI JSON Response
    let prioritizedVisits = [];
    try {
      prioritizedVisits = JSON.parse(aiResponseText);
    } catch (e) {
      // Handle case where LLM returned markdown wrapped JSON
      const cleanJson = aiResponseText.replace(/```json/g, '').replace(/```/g, '').trim();
      prioritizedVisits = JSON.parse(cleanJson);
    }

    // Merge AI insights with original retailer data
    const enrichedResults = prioritizedVisits.map(pv => {
      const retailerDetails = targetRetailers.find(r => r.retailer_id === pv.retailer_id);
      return {
        ...retailerDetails.toObject(),
        aiPriorityScore: pv.priority_score,
        explainableWhy: pv.explainableWhy
      };
    });

    // Sort by highest priority
    enrichedResults.sort((a, b) => b.aiPriorityScore - a.aiPriorityScore);

    res.json({ success: true, data: enrichedResults });

  } catch (error) {
    console.error('Error in Dynamic Route API:', error);
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
});

module.exports = router;
