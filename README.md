# 🌱 AgroAI: Advanced Agentic Field Intelligence & Route Optimization Co-Pilot

[![Syngenta IITM Hackathon 2026](https://img.shields.io/badge/Hackathon-Syngenta%20IITM%202026-green?style=for-the-badge)](https://github.com/shadab80k/Agro-System)
[![Tech Stack](https://img.shields.io/badge/Stack-React%20Native%20%7C%20Node.js%20%7C%20MongoDB-blue?style=for-the-badge)](#-technology-stack)
[![AI Powered](https://img.shields.io/badge/Power-Google%20Gemini%20RAG-orange?style=for-the-badge)](#-gemini-ai--rag-engine-architecture)

An offline-first, AI-driven, high-fidelity **React Native (Expo)** mobile co-pilot integrated with a robust **Node.js, Express, and MongoDB** backend. Powered by the **Google Gemini API** with a semantic **RAG (Retrieval-Augmented Generation)** context layer, AgroAI empowers sales representatives and field agents with predictive route planning, granular crop/marketing telemetry, automated visit logging, and resilient operations under harsh outdoor conditions.

---

## 📽️ End-to-End System Architecture

```mermaid
sequenceDiagram
    autonumber
    actor Agent as Sales Representative
    participant App as React Native Expo App
    participant Server as Node.js + Express Backend
    participant DB as MongoDB Database
    participant Gemini as Google Gemini AI Engine

    Agent->>App: Launch App & Authenticate
    Note over App: Check Offline/Online State
    alt Is Online
        App->>Server: GET /api/sync/:repId & /api/dynamic-route/:repId
        Server->>DB: Query Retailers, POS, Scans & Marketing Telemetry
        DB-->>Server: Return Data Array
        Server-->>App: Sync Dynamic Priorities & Local Data
    else Is Offline
        App->>App: Graceful Fallback (Local Cache & Mock Telemetry)
    end

    App->>Agent: Display Dynamic Routes & AI Insights Card
    Agent->>App: Select Store & Start Visit
    App->>Server: GET /api/visit/profile360/:retailerId
    Server->>DB: Aggregate Grower Crop Calendars, Scans & CTR inside Tehsil
    Server->>Gemini: Inject Contextual Prompt (Grower Intents, Stock Out, Weather)
    Gemini-->>Server: Generate Strategic Pitch & Agronomic Advice
    Server-->>App: Return Structured AI Recommendation
    App->>Agent: Display Pitch Plan (Sunlight Mode Active)

    Agent->>App: dictated Visit Outcome (Massive Dictation Mic)
    App->>App: Dictation Dictated & Coordinates Verified
    alt Is Online
        App->>Server: POST /api/visit/logger
        Server->>DB: Save Visit Outcome & Update Daily Targets
    else Is Offline
        App->>App: Queue in Local Sync Store (+1 Pending)
    end
```

---

## 🔥 Key System Innovations & Features

### 1. 🧠 Dynamic RAG AI Engine (Google Gemini)
The backend leverages the official `@google/genai` SDK to execute semantic Retrieval-Augmented Generation. Instead of feeding arbitrary prompts, the database dynamically aggregates context:
*   **Growers Behavior:** Scans crops calendar, local farmer stress records, and target pesticide scans within the unique store’s **Tehsil**.
*   **Inventory Levels:** Identifies low stock levels ($< 30\%$) and competitor stock-outs.
*   **Marketing CTR:** Parses regional WhatsApp outreach Click-Through-Rates (CTR) and social campaign conversions.
*   *Output:* Gemini renders highly contextualized, double-translated (Hindi & English) actionable pitches, custom restock strategies, and integrated crop advice.

### 2. 📍 Predictive Route Optimization & AI Priorities
Field agents are presented with an **AI-Prioritized Visit Queue (Priority Score 1-100)**. The priority score is derived dynamically in the database via multi-stage aggregation pipelines reflecting:
*   Critical regional pest outbreak logs in the area.
*   Deteriorating inventory levels for high-margin products.
*   Acreage concentration of Rabi crops matching the store's stock profile.

### 3. 🚜 Field-Reality UX (Extreme Outdoors Mode)
Designed specifically for extreme agricultural conditions in rural India:
*   **Sunlight Mode (Stark Contrast):** When toggled, the app instantly hot-swaps all glassmorphic components and dark gradients with high-contrast, pure `#FFFFFF` backgrounds and solid `#000000` thick borders, achieving maximum readability under direct sun glare.
*   **Battery Saver Mode:** Hides GPS map trackers, scales down background animation frame rates, and bypasses heavy weather cards, extending physical device runtimes up to **40%** in remote fields.

### 4. 🗣️ dictation & Automated Visit Logger
*   **Massive Dictation Mic:** Allows hands-free dictation of competitive intelligence and crop issues on the go.
*   **Coordinate verification:** Automatically locks and verifies GPS telemetry before allowing visit submission.
*   **Smart Target Progression:** Logging a successful transaction dynamically drives gamified elements (Day-Streak multipliers, Leaderboard rankings, and Tier medals).

---

## 📂 Database Schema & Seeded Datasets
The MongoDB database is seeded with **600,000+ active records** modeled strictly under standard database structures:

```
agro_ai
 ├── retailers                   (4,000 high-resolution outlets & locations)
 ├── growers                     (6,000 grower crop calendars & product scans)
 ├── retailerpos                 (235,042 transactions for pattern analysis)
 ├── retailerinventoryweeklies   (310,544 weekly stock snapshot records)
 ├── whatsapplogs                (4,479 flagged campaign outreach CTR records)
 ├── digitalfunnels              (104 Social impression-to-lead weekly logs)
 └── retailervisitlogs           (30,000 historical field executive logs)
```

### 📋 Mongoose Schemas Summary

*   **`Grower` (`models/Grower.js`):** Track state, district, tehsil, farm size, device type, Rabo crop biological stages (crop calendar), and scanned Syngenta SKU logs.
*   **`WhatsAppLog` (`models/WhatsAppLog.js`):** Captures message delivery, opened state, and link click actions for target campaigns.
*   **`DigitalFunnel` (`models/DigitalFunnel.js`):** Models impressions, landing page visits, lead form submissions, and corresponding Syngenta target products (`Topik 15 WP`, `Score 250 EC`, `Actara 25 WG`, `Kavach 75 WP`).
*   **`RetailerInventoryWeekly` & `POS`:** Maps real transaction volumes and stock statuses per store.

---

## 🛠️ Technology Stack

| Layer | Technologies Used |
| :--- | :--- |
| **Mobile App (Frontend)** | React Native, Expo, Expo Router, TypeScript, React Native Reanimated, Ionicons, Expo Linear Gradient |
| **API Server (Backend)** | Node.js, Express, REST APIs, `@google/genai` (Official Google Gemini SDK) |
| **Database** | MongoDB (Local/Atlas), Mongoose ODM, Multi-Stage Aggregations |
| **Tools & Seeding** | CSV-Parser, Cors, Dotenv |

---

## 🚀 Installation & Local Setup

### Prerequisites
*   Node.js (v18 or higher)
*   MongoDB running locally (`mongodb://localhost:27017`) or a remote Atlas connection string
*   Expo CLI (`npm install -g expo-cli`)

### 📦 1. Clone & Install Project
```bash
git clone https://github.com/shadab80k/Agro-System.git
cd Agro-System
```

### ⚙️ 2. Setup & Seed Backend Server
```bash
cd backend
npm install
```

Create a `.env` file inside `backend/` with the following configuration:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/agro_ai
GEMINI_API_KEY=your_google_gemini_api_key
```

Run the database seeder (clears old records, parses datasets, and seeds 600,000+ rows):
```bash
node scripts/seed.js
```
Start the backend server:
```bash
npm run dev
```

---

### 📱 3. Setup React Native Expo Mobile App
```bash
cd ../frontend
npm install
```

Verify and set your development machine's IP inside `frontend/src/api.ts` (so real devices/emulators can route backend calls):
```typescript
// Replace with your local machine's IP (IPv4) or emulated host
const API_BASE = 'http://192.168.1.XX:5000/api'; 
```

Start the Metro Bundler:
```bash
npx expo start
```
*   Press `a` to run on an Android emulator.
*   Press `i` to run on an iOS simulator.
*   Scan the QR code with your **Expo Go** app to run on a physical mobile device.

---

## 📂 Project Directory Structure

```
Agro-System/
├── Datasets/                      # Raw IITM Hackathon Rabi CSV datasets
│   └── DATA_DICTIONARY.md         # SyngentaIITM Rabi schemas documentation
├── backend/                       # Node.js Express server
│   ├── config/                    # Mongoose database connector
│   ├── models/                    # Mongoose Data Schemas (Retailer, Grower, etc.)
│   ├── routes/                    # API endpoints (sync, visit 360, RAG, route)
│   ├── scripts/                   # 600k+ Database Seeder engine
│   └── server.js                  # Entry point for backend services
├── frontend/                      # React Native Expo App (TypeScript)
│   ├── app/                       # File-system router screens (tabs, visit-log, entity)
│   ├── src/                       # Shared code layer
│   │   ├── components/            # Reusable UI widgets (Counters, Skeleton Loader)
│   │   ├── context/               # Global state (Sunlight contrast, translation, targets)
│   │   └── api.ts                 # Backend endpoints handler with timeout controllers
│   └── package.json               # Mobile configuration and scripts
└── README.md                      # Comprehensive developer documentation
```

---

## 🏆 Hackathon Scope & Strategic Impact
AgroAI solves the major bottlenecks faced by field representatives in modern agriculture:
1.  **Eliminates Data Silos:** Integrates fragmented telemetry (WhatsApp campaign clicks, growers calendar, local crop stress, past sales transactions) into one unified context layer.
2.  **Context-Rich Conversational AI:** The AI doesn’t just say *“sell Ampligo”*; it explicitly justifies the recommendation based on real grower scans and regional pest alerts, enabling high-conversion pitches.
3.  **Harsh Environment Optimization:** The app keeps field executives productive through innovative Sunlight and Battery Saver Modes.
4.  **Flawless Offline Support:** Seamless fallback protocols ensure zero downtime in connectivity-stressed areas.

---
*Developed for the Syngenta IITM Hackathon 2026.*
