require('dotenv').config();
const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const mongoose = require('mongoose');

// Models
const RepTerritory = require('../models/RepTerritory');
const Retailer = require('../models/Retailer');
const RetailerInventoryWeekly = require('../models/RetailerInventoryWeekly');
const RetailerPos = require('../models/RetailerPos');
const RetailerVisitLog = require('../models/RetailerVisitLog');

// Connect to DB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/agro_ai');
    console.log('MongoDB Connected for Seeding');
  } catch (error) {
    console.error('MongoDB Connection Error:', error);
    process.exit(1);
  }
};

const DATASETS_PATH = path.join(__dirname, '../../Datasets');

const parseCSV = (filePath, transformRow = (row) => row) => {
  return new Promise((resolve, reject) => {
    const results = [];
    if (!fs.existsSync(filePath)) {
      console.warn(`File not found: ${filePath}`);
      return resolve([]); // Return empty array if file is missing to continue
    }
    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', (data) => results.push(transformRow(data)))
      .on('end', () => resolve(results))
      .on('error', (error) => reject(error));
  });
};

const seedData = async () => {
  try {
    console.log('Starting data seeding...');
    
    // Clear existing data
    await RepTerritory.deleteMany({});
    await Retailer.deleteMany({});
    await RetailerInventoryWeekly.deleteMany({});
    await RetailerPos.deleteMany({});
    await RetailerVisitLog.deleteMany({});
    console.log('Cleared existing data.');

    // 1. reps_territory.csv
    console.log('Parsing reps_territory.csv...');
    const repsTerritory = await parseCSV(path.join(DATASETS_PATH, 'reps_territory.csv'), (row) => {
      let tehsil_list = [];
      try {
        // Handle possible single quotes or bad formatting if any, otherwise standard JSON parse
        const cleanStr = row.tehsil_list ? row.tehsil_list.replace(/'/g, '"') : '[]';
        tehsil_list = JSON.parse(cleanStr);
      } catch (e) {
        // Fallback split by comma if parsing fails
        tehsil_list = row.tehsil_list ? row.tehsil_list.replace(/[\[\]]/g, '').split(',').map(s => s.trim()) : [];
      }
      return {
        rep_id: row.rep_id,
        territory_id: row.territory_id,
        territory_name: row.territory_name,
        state: row.state,
        district: row.district,
        tehsil_list: tehsil_list
      };
    });
    if (repsTerritory.length > 0) await RepTerritory.insertMany(repsTerritory);
    console.log(`Inserted ${repsTerritory.length} RepTerritory records.`);

    // 2. retailers.csv
    console.log('Parsing retailers.csv...');
    const retailers = await parseCSV(path.join(DATASETS_PATH, 'retailers.csv'));
    if (retailers.length > 0) await Retailer.insertMany(retailers);
    console.log(`Inserted ${retailers.length} Retailer records.`);

    // 3. retailer_inventory_weekly.csv
    console.log('Parsing retailer_inventory_weekly.csv...');
    const retailerInventory = await parseCSV(path.join(DATASETS_PATH, 'retailer_inventory_weekly.csv'));
    if (retailerInventory.length > 0) await RetailerInventoryWeekly.insertMany(retailerInventory);
    console.log(`Inserted ${retailerInventory.length} RetailerInventoryWeekly records.`);

    // 4. retailer_pos.csv
    console.log('Parsing retailer_pos.csv...');
    const retailerPos = await parseCSV(path.join(DATASETS_PATH, 'retailer_pos.csv'));
    if (retailerPos.length > 0) await RetailerPos.insertMany(retailerPos);
    console.log(`Inserted ${retailerPos.length} RetailerPos records.`);

    // 5. retailer_visit_log.csv
    console.log('Parsing retailer_visit_log.csv...');
    const visitLogs = await parseCSV(path.join(DATASETS_PATH, 'retailer_visit_log.csv'));
    if (visitLogs.length > 0) await RetailerVisitLog.insertMany(visitLogs);
    console.log(`Inserted ${visitLogs.length} RetailerVisitLog records.`);

    console.log('Data Seeding Completed Successfully!');
    process.exit();
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

const run = async () => {
  await connectDB();
  await seedData();
};

run();
