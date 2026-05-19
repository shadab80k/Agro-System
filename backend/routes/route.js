const express = require('express');
const router = express.Router();
const { GoogleGenAI } = require('@google/genai');

const RepTerritory = require('../models/RepTerritory');
const Retailer = require('../models/Retailer');
const RetailerInventoryWeekly = require('../models/RetailerInventoryWeekly');
const RetailerPos = require('../models/RetailerPos');
const Grower = require('../models/Grower');
const WhatsAppLog = require('../models/WhatsAppLog');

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

    // Fetch regional Grower contexts (scans, campaigns)
    const targetTehsilIds = [...new Set(targetRetailers.map(r => r.tehsil))];
    const growersInTehsils = await Grower.find({ tehsil: { $in: targetTehsilIds } });
    const growerIds = growersInTehsils.map(g => g.grower_id);
    const whatsappLogs = await WhatsAppLog.find({ grower_id: { $in: growerIds } });

    // Prepare context for LLM
    const contextData = targetRetailers.map(r => {
      const rInv = inventory.filter(i => i.retailer_id === r.retailer_id);
      const rPos = pos.filter(p => p.retailer_id === r.retailer_id);
      
      const rGrowers = growersInTehsils.filter(g => g.tehsil === r.tehsil);
      const rGrowerIds = rGrowers.map(g => g.grower_id);
      const rScansCount = rGrowers.filter(g => g.product_scan === true).length;
      const rScannedProducts = [...new Set(rGrowers.filter(g => g.product_scan === true && g.product_name).map(g => g.product_name))];

      const rWhatsApp = whatsappLogs.filter(w => rGrowerIds.includes(w.grower_id));
      const rClicks = rWhatsApp.filter(w => w.clicked_status === true).length;
      const rOpens = rWhatsApp.filter(w => w.opened_status === true).length;

      return {
        retailer_id: r.retailer_id,
        district: r.district,
        tehsil: r.tehsil,
        inventory_snapshot: rInv.map(i => ({ sku: i.sku_name, qty: i.sku_qty })),
        recent_sales: rPos.length,
        grower_context: {
          total_growers: rGrowers.length,
          grower_scans_count: rScansCount,
          grower_scanned_products: rScannedProducts,
          whatsapp_engagement: {
            sent: rWhatsApp.length,
            opened: rOpens,
            clicked: rClicks
          }
        }
      };
    });

    const prompt = `
      You are an expert Agronomic Sales AI Co-pilot for Syngenta.
      I will provide you with a list of retailers, their inventory levels, recent sales activity, and regional grower (farmer) telemetry.
      
      Grower Telemetry includes:
      - total_growers: Total registered farmers in the retailer's tehsil.
      - grower_scans_count: Number of times farmers scanned Syngenta product QR codes in that tehsil.
      - grower_scanned_products: Specific product names scanned by growers.
      - whatsapp_engagement: Click/open metrics for WhatsApp campaign outreach.
      
      Your task is to prioritize which retailers the sales rep should visit today.
      Return EXACTLY a JSON array of objects. Do not include markdown formatting or backticks.
      
      Each object MUST have the following structure:
      {
        "retailer_id": "string",
        "priority_score": number (1-100),
        "explainableWhy": "string explaining exactly why this visit is recommended (e.g. 'Miravis Duo inventory is low, but 5 local growers scanned QR codes for this product recently, indicating high active demand')"
      }
      
      Prioritize based on low inventory (qty < 5), high grower scanned intent, high WhatsApp campaign click interest, high recent sales, or crop calendar requirements.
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
      const mockResult = targetRetailers.slice(0, 5).map((r, idx) => {
        const rGrowers = growersInTehsils.filter(g => g.tehsil === r.tehsil);
        const rScansCount = rGrowers.filter(g => g.product_scan === true).length;
        const rScannedProducts = [...new Set(rGrowers.filter(g => g.product_scan === true && g.product_name).map(g => g.product_name))];
        
        let insight = `Simulated AI insight: Inventory levels are critically low at this location in ${r.district}. `;
        if (rScansCount > 0) {
          insight += `${rScansCount} local growers in ${r.tehsil} have scanned QR codes for ${rScannedProducts.join(', ') || 'Syngenta products'}, indicating immediate regional buying intent. Restock recommended.`;
        } else {
          insight += `Adjacent tehsils report sudden demand surges due to weather changes. Restock recommended.`;
        }
        return {
          retailer_id: r.retailer_id,
          priority_score: 95 - (idx * 5),
          explainableWhy: insight
        };
      });
      aiResponseText = JSON.stringify(mockResult);
    }

    // Parse the AI JSON Response with Multi-Tier Fallback
    let prioritizedVisits = [];
    try {
      prioritizedVisits = JSON.parse(aiResponseText);
    } catch (e) {
      try {
        // Handle case where LLM returned markdown wrapped JSON
        const cleanJson = aiResponseText.replace(/```json/g, '').replace(/```/g, '').trim();
        prioritizedVisits = JSON.parse(cleanJson);
      } catch (parseErr) {
        console.error('LLM returned completely unparseable JSON. Falling back to local scoring heuristics.', parseErr);
        // Clean emergency fallback
        prioritizedVisits = targetRetailers.slice(0, 5).map((r, idx) => ({
          retailer_id: r.retailer_id,
          priority_score: 90 - (idx * 5),
          explainableWhy: "Emergency Fallback heuristic: High strategic importance in " + r.district + ". Please check inventory levels."
        }));
      }
    }

    // Merge AI insights with original retailer data - Safeguarded against Undefined hallucination
    const enrichedResults = [];
    for (const pv of prioritizedVisits) {
      const retailerDetails = targetRetailers.find(r => r.retailer_id === pv.retailer_id);
      if (retailerDetails) {
        enrichedResults.push({
          ...retailerDetails.toObject(),
          aiPriorityScore: pv.priority_score || 50,
          explainableWhy: pv.explainableWhy || "Routine field visit scheduled."
        });
      } else {
        console.warn(`AI suggested unknown retailer ID: ${pv.retailer_id}. Gracefully omitted to prevent crash.`);
      }
    }

    // Sort by highest priority
    enrichedResults.sort((a, b) => b.aiPriorityScore - a.aiPriorityScore);

    res.json({ success: true, data: enrichedResults });

  } catch (error) {
    console.error('Error in Dynamic Route API:', error);
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
});

module.exports = router;
