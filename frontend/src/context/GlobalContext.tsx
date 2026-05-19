import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { fetchSyncData, fetchDashboardData, postVisitLog, fetchDynamicRoute } from '../api';// ==================== TYPES ====================
export type Language = 'en' | 'hi';
export type EntityType = 'retailer' | 'farmer' | 'distributor';
export type VisitStatus = 'pending' | 'completed';

export interface Entity {
  id: string;
  type: EntityType;
  name: string;
  nameHi: string;
  phone: string;
  address: string;
  addressHi: string;
  aiPriority: number; // 1-100, higher = more urgent
  aiReason: string;
  aiReasonHi: string;
  lastVisit: string;
  status: VisitStatus;
  // Retailer specific
  inventoryHealth?: number; // 0-100
  pendingOrders?: number;
  // Farmer specific
  cropHealthScore?: number; // NDVI simulation 0-100
  cropType?: string;
  cropTypeHi?: string;
  acreage?: number;
  // Distributor specific
  monthlyVolume?: number;
  creditStatus?: string;
  // Regional dynamic metadata
  territoryId?: string;
  tehsil?: string;
}

export interface Alert {
  id: string;
  type: 'pest' | 'demand' | 'competitor' | 'weather' | 'price';
  title: string;
  titleHi: string;
  description: string;
  descriptionHi: string;
  severity: 'high' | 'medium' | 'low';
  timestamp: string;
  entityId?: string;
}

export interface AIRecommendation {
  productToPitch: string;
  productToPitchHi: string;
  promotionalMechanic: string;
  promotionalMechanicHi: string;
  agronomicAdvice: string;
  agronomicAdviceHi: string;
  explainableAI: string;
  explainableAIHi: string;
}

export interface Product {
  id: string;
  name: string;
  nameHi: string;
  category: string;
  categoryHi: string;
  price: string;
  description: string;
  descriptionHi: string;
  inStock: boolean;
  offlineAvailable: boolean;
}

export interface VisitOutcome {
  orderPlaced: boolean;
  demoGiven: boolean;
  followUpRequired: boolean;
  shopClosed: boolean;
  competitorNotes: string;
}

export interface DailyTarget {
  visits: { current: number; target: number };
  orders: { current: number; target: number };
  revenue: { current: number; target: number };
}

export interface Weather {
  temp: number;
  condition: string;
  conditionHi: string;
  humidity: number;
  advisory: string;
  advisoryHi: string;
}

interface GlobalContextType {
  // Auth & Core States
  isAuthenticated: boolean;
  setIsAuthenticated: (val: boolean) => void;
  isOffline: boolean;
  setIsOffline: (val: boolean) => void;
  isLoading: boolean;
  pendingSyncCount: number;
  setPendingSyncCount: (val: number) => void;
  
  // Language
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  
  // Field-Reality UX
  sunlightMode: boolean;
  setSunlightMode: (val: boolean) => void;
  batterySaverMode: boolean;
  setBatterySaverMode: (val: boolean) => void;
  
  // Data
  entities: Entity[];
  setEntities: React.Dispatch<React.SetStateAction<Entity[]>>;
  alerts: Alert[];
  dailyTarget: DailyTarget;
  setDailyTarget: React.Dispatch<React.SetStateAction<DailyTarget>>;
  weather: Weather;
  products: Product[];
  
  // Actions
  markVisitComplete: (entityId: string, outcomes?: VisitOutcome) => void;
  getEntityById: (id: string) => Entity | undefined;
  getAIRecommendation: (entity: Entity) => AIRecommendation;
  logout: () => void;
}

// ==================== TRANSLATIONS ====================
const translations: Record<Language, Record<string, string>> = {
  en: {
    // Auth
    welcome: 'Welcome to Agro AI',
    tagline: 'Your AI-Powered Field Co-Pilot',
    selectLanguage: 'Select Language',
    english: 'English',
    hindi: 'हिंदी',
    login: 'Login',
    email: 'Email',
    password: 'Password',
    forgotPassword: 'Forgot Password?',
    syncingData: 'Syncing Data...',
    preparingDashboard: 'Preparing your dashboard',
    
    // Dashboard
    dashboard: 'Dashboard',
    goodMorning: 'Good Morning',
    goodAfternoon: 'Good Afternoon',
    goodEvening: 'Good Evening',
    todaysTargets: "Today's Targets",
    visits: 'Visits',
    orders: 'Orders',
    revenue: 'Revenue',
    weather: 'Weather',
    urgentAlerts: 'Urgent Alerts',
    viewAll: 'View All',
    sunlightMode: 'Sunlight Mode',
    batterySaver: 'Battery Saver',
    online: 'Online',
    offline: 'Offline',
    pendingSync: 'Pending Sync',
    
    // Route
    route: 'My Route',
    retailers: 'Retailers',
    farmers: 'Farmers',
    distributors: 'Distributors',
    pending: 'Pending',
    completed: 'Completed',
    searchPlaceholder: 'Search by name...',
    priority: 'Priority',
    aiInsight: 'AI Insight',
    lastVisit: 'Last Visit',
    noVisitsToday: 'No visits scheduled',
    
    // Alerts
    alerts: 'Alerts',
    pestAlert: 'Pest Alert',
    demandSpike: 'Demand Spike',
    competitorActivity: 'Competitor Activity',
    weatherWarning: 'Weather Warning',
    priceChange: 'Price Change',
    high: 'High',
    medium: 'Medium',
    low: 'Low',
    
    // Profile
    profile: 'Profile',
    myPerformance: 'My Performance',
    thisMonth: 'This Month',
    totalVisits: 'Total Visits',
    conversionRate: 'Conversion Rate',
    avgOrderValue: 'Avg Order Value',
    productCatalog: 'Product Catalog',
    offlineAvailable: 'Offline Available',
    settings: 'Settings',
    logout: 'Logout',
    
    // Entity Profile 360
    profile360: 'Profile 360',
    inventoryHealth: 'Inventory Health',
    cropHealth: 'Crop Health (NDVI)',
    purchaseHistory: 'Purchase History',
    quickActions: 'Quick Actions',
    call: 'Call',
    whatsapp: 'WhatsApp',
    directions: 'Directions',
    aiNextBestAction: 'AI Next Best Action',
    productToPitch: 'Product to Pitch',
    promotionalMechanic: 'Promotional Mechanic',
    agronomicAdvice: 'Agronomic Advice',
    whyRecommendation: 'Why this recommendation?',
    requestRestock: 'Request Restock',
    lowInventoryAlert: 'Low Inventory Alert',
    startVisit: 'Start Visit',
    
    // Visit Logger
    visitLogger: 'Visit Logger',
    shopClosed: 'Shop Closed / Unavailable',
    visitOutcome: 'Visit Outcome',
    orderPlaced: 'Order Placed',
    demoGiven: 'Demo Given',
    followUpRequired: 'Follow-up Required',
    competitorLog: 'Log Competitor Activity',
    speakToLog: 'Tap mic to speak...',
    locationVerified: 'Location Verified',
    verifyingLocation: 'Verifying Location...',
    submitVisit: 'Submit Visit',
    visitSubmitted: 'Visit Submitted Successfully!',
    
    // Common
    back: 'Back',
    save: 'Save',
    cancel: 'Cancel',
    confirm: 'Confirm',
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    acres: 'acres',
    products: 'Products',
    monthlyVolume: 'Monthly Volume',
    creditStatus: 'Credit Status',
    productCatalogTitle: 'Syngenta Product Catalog',
    insecticide: 'Insecticide',
    fungicide: 'Fungicide',
    seedTreatment: 'Seed Treatment',
    herbicide: 'Herbicide',
    inStock: 'In Stock',
    outOfStock: 'Out of Stock',
    streak: 'Day Streak',
    rank: 'Rank',
    starPerformer: 'Star Performer',
    viewEntity: 'View Entity',
    batterySaverActive: 'Battery Saver Active',
    mapsDisabled: 'Maps disabled to save battery',
    displaySettings: 'Display Settings',
    notifications: 'Notifications',
    close: 'Close',
    general: 'General',
  },
  hi: {
    // Auth
    welcome: 'एग्रो AI में आपका स्वागत है',
    tagline: 'आपका AI-संचालित फील्ड सह-पायलट',
    selectLanguage: 'भाषा चुनें',
    english: 'English',
    hindi: 'हिंदी',
    login: 'लॉग इन',
    email: 'ईमेल',
    password: 'पासवर्ड',
    forgotPassword: 'पासवर्ड भूल गए?',
    syncingData: 'डेटा सिंक हो रहा है...',
    preparingDashboard: 'आपका डैशबोर्ड तैयार हो रहा है',
    
    // Dashboard
    dashboard: 'डैशबोर्ड',
    goodMorning: 'सुप्रभात',
    goodAfternoon: 'नमस्कार',
    goodEvening: 'शुभ संध्या',
    todaysTargets: 'आज के लक्ष्य',
    visits: 'विज़िट',
    orders: 'ऑर्डर',
    revenue: 'राजस्व',
    weather: 'मौसम',
    urgentAlerts: 'जरूरी अलर्ट',
    viewAll: 'सभी देखें',
    sunlightMode: 'सनलाइट मोड',
    batterySaver: 'बैटरी सेवर',
    online: 'ऑनलाइन',
    offline: 'ऑफलाइन',
    pendingSync: 'सिंक बाकी',
    
    // Route
    route: 'मेरा रूट',
    retailers: 'रिटेलर',
    farmers: 'किसान',
    distributors: 'वितरक',
    pending: 'बाकी',
    completed: 'पूर्ण',
    searchPlaceholder: 'नाम से खोजें...',
    priority: 'प्राथमिकता',
    aiInsight: 'AI इनसाइट',
    lastVisit: 'अंतिम विज़िट',
    noVisitsToday: 'आज कोई विज़िट नहीं',
    
    // Alerts
    alerts: 'अलर्ट',
    pestAlert: 'कीट अलर्ट',
    demandSpike: 'मांग में वृद्धि',
    competitorActivity: 'प्रतियोगी गतिविधि',
    weatherWarning: 'मौसम चेतावनी',
    priceChange: 'मूल्य परिवर्तन',
    high: 'उच्च',
    medium: 'मध्यम',
    low: 'निम्न',
    
    // Profile
    profile: 'प्रोफाइल',
    myPerformance: 'मेरा प्रदर्शन',
    thisMonth: 'इस महीने',
    totalVisits: 'कुल विज़िट',
    conversionRate: 'रूपांतरण दर',
    avgOrderValue: 'औसत ऑर्डर मूल्य',
    productCatalog: 'उत्पाद कैटलॉग',
    offlineAvailable: 'ऑफलाइन उपलब्ध',
    settings: 'सेटिंग्स',
    logout: 'लॉग आउट',
    
    // Entity Profile 360
    profile360: 'प्रोफाइल 360',
    inventoryHealth: 'इन्वेंटरी स्वास्थ्य',
    cropHealth: 'फसल स्वास्थ्य (NDVI)',
    purchaseHistory: 'खरीद इतिहास',
    quickActions: 'त्वरित कार्य',
    call: 'कॉल',
    whatsapp: 'व्हाट्सएप',
    directions: 'दिशा',
    aiNextBestAction: 'AI अगली सर्वोत्तम कार्रवाई',
    productToPitch: 'पिच करने के लिए उत्पाद',
    promotionalMechanic: 'प्रोमोशनल मैकेनिक',
    agronomicAdvice: 'कृषि सलाह',
    whyRecommendation: 'यह सिफारिश क्यों?',
    requestRestock: 'रीस्टॉक अनुरोध',
    lowInventoryAlert: 'कम इन्वेंटरी अलर्ट',
    startVisit: 'विज़िट शुरू करें',
    
    // Visit Logger
    visitLogger: 'विज़िट लॉगर',
    shopClosed: 'दुकान बंद / अनुपलब्ध',
    visitOutcome: 'विज़िट परिणाम',
    orderPlaced: 'ऑर्डर दिया',
    demoGiven: 'डेमो दिया',
    followUpRequired: 'फॉलो-अप आवश्यक',
    competitorLog: 'प्रतियोगी गतिविधि लॉग करें',
    speakToLog: 'बोलने के लिए माइक टैप करें...',
    locationVerified: 'स्थान सत्यापित',
    verifyingLocation: 'स्थान सत्यापित हो रहा है...',
    submitVisit: 'विज़िट सबमिट करें',
    visitSubmitted: 'विज़िट सफलतापूर्वक सबमिट!',
    
    // Common
    back: 'वापस',
    save: 'सहेजें',
    cancel: 'रद्द करें',
    confirm: 'पुष्टि करें',
    loading: 'लोड हो रहा है...',
    error: 'त्रुटि',
    success: 'सफल',
    acres: 'एकड़',
    products: 'उत्पाद',
    monthlyVolume: 'मासिक मात्रा',
    creditStatus: 'क्रेडिट स्थिति',
    productCatalogTitle: 'सिंजेंटा उत्पाद कैटलॉग',
    insecticide: 'कीटनाशक',
    fungicide: 'फफूंदनाशक',
    seedTreatment: 'बीज उपचार',
    herbicide: 'शाकनाशी',
    inStock: 'स्टॉक में',
    outOfStock: 'स्टॉक में नहीं',
    streak: 'दिन की स्ट्रीक',
    rank: 'रैंक',
    starPerformer: 'स्टार प्रदर्शक',
    viewEntity: 'एंटिटी देखें',
    batterySaverActive: 'बैटरी सेवर सक्रिय',
    mapsDisabled: 'बैटरी बचाने के लिए मैप अक्षम',
    displaySettings: 'डिस्प्ले सेटिंग्स',
    notifications: 'सूचनाएं',
    close: 'बंद करें',
    general: 'सामान्य',
  },
};

// ==================== MOCK DATA ====================
const mockEntities: Entity[] = [
  // Retailers
  {
    id: 'r1',
    type: 'retailer',
    name: 'Krishna Agro Store',
    nameHi: 'कृष्णा एग्रो स्टोर',
    phone: '+91 98765 43210',
    address: '123 Main Market, Sonipat, Haryana',
    addressHi: '123 मुख्य बाजार, सोनीपत, हरियाणा',
    aiPriority: 95,
    aiReason: 'Low inventory on Ampligo + competitor stocked nearby. High conversion potential.',
    aiReasonHi: 'Ampligo की इन्वेंटरी कम + पास में प्रतियोगी का स्टॉक। उच्च रूपांतरण संभावना।',
    lastVisit: '3 days ago',
    status: 'pending',
    inventoryHealth: 25,
    pendingOrders: 2,
  },
  {
    id: 'r2',
    type: 'retailer',
    name: 'Sharma Seeds & Pesticides',
    nameHi: 'शर्मा सीड्स एंड पेस्टिसाइड्स',
    phone: '+91 98765 12345',
    address: '45 Agri Complex, Karnal, Haryana',
    addressHi: '45 एग्री कॉम्प्लेक्स, करनाल, हरियाणा',
    aiPriority: 78,
    aiReason: 'Pending payment collection. New fungicide launch opportunity.',
    aiReasonHi: 'बकाया भुगतान संग्रह। नई फफूंदनाशक लॉन्च का अवसर।',
    lastVisit: '1 week ago',
    status: 'pending',
    inventoryHealth: 60,
    pendingOrders: 1,
  },
  {
    id: 'r3',
    type: 'retailer',
    name: 'Punjab Agri Mart',
    nameHi: 'पंजाब एग्री मार्ट',
    phone: '+91 99887 65432',
    address: '78 GT Road, Ludhiana, Punjab',
    addressHi: '78 जीटी रोड, लुधियाना, पंजाब',
    aiPriority: 45,
    aiReason: 'Regular check-in scheduled. Good stock levels.',
    aiReasonHi: 'नियमित चेक-इन निर्धारित। अच्छा स्टॉक स्तर।',
    lastVisit: '2 days ago',
    status: 'completed',
    inventoryHealth: 85,
    pendingOrders: 0,
  },
  // Farmers
  {
    id: 'f1',
    type: 'farmer',
    name: 'Ramesh Kumar',
    nameHi: 'रमेश कुमार',
    phone: '+91 94567 89012',
    address: 'Village Kheri, Block Ganaur, Sonipat',
    addressHi: 'गाँव खेड़ी, ब्लॉक गनौर, सोनीपत',
    aiPriority: 92,
    aiReason: 'NDVI shows early stress. Pest emergence detected in nearby fields. Immediate intervention needed.',
    aiReasonHi: 'NDVI प्रारंभिक तनाव दिखाता है। पास के खेतों में कीट उभार का पता चला। तत्काल हस्तक्षेप आवश्यक।',
    lastVisit: '5 days ago',
    status: 'pending',
    cropHealthScore: 45,
    cropType: 'Wheat',
    cropTypeHi: 'गेहूं',
    acreage: 12,
  },
  {
    id: 'f2',
    type: 'farmer',
    name: 'Sukhwinder Singh',
    nameHi: 'सुखविंदर सिंह',
    phone: '+91 98123 45678',
    address: 'Village Samana, Patiala, Punjab',
    addressHi: 'गाँव समाना, पटियाला, पंजाब',
    aiPriority: 68,
    aiReason: 'Ready for Rabi season input planning. High-value farmer.',
    aiReasonHi: 'रबी सीजन इनपुट प्लानिंग के लिए तैयार। उच्च-मूल्य किसान।',
    lastVisit: '1 week ago',
    status: 'pending',
    cropHealthScore: 78,
    cropType: 'Paddy',
    cropTypeHi: 'धान',
    acreage: 25,
  },
  {
    id: 'f3',
    type: 'farmer',
    name: 'Harpreet Kaur',
    nameHi: 'हरप्रीत कौर',
    phone: '+91 97654 32109',
    address: 'Village Rajpura, Patiala, Punjab',
    addressHi: 'गाँव राजपुरा, पटियाला, पंजाब',
    aiPriority: 35,
    aiReason: 'Demo completed. Follow-up for feedback.',
    aiReasonHi: 'डेमो पूर्ण। फीडबैक के लिए फॉलो-अप।',
    lastVisit: 'Yesterday',
    status: 'completed',
    cropHealthScore: 88,
    cropType: 'Cotton',
    cropTypeHi: 'कपास',
    acreage: 8,
  },
  // Distributors
  {
    id: 'd1',
    type: 'distributor',
    name: 'Haryana Agri Distributors',
    nameHi: 'हरियाणा एग्री डिस्ट्रीब्यूटर्स',
    phone: '+91 98000 12345',
    address: 'Industrial Area, Panipat, Haryana',
    addressHi: 'औद्योगिक क्षेत्र, पानीपत, हरियाणा',
    aiPriority: 88,
    aiReason: 'Q3 review pending. New SKU launch briefing required.',
    aiReasonHi: 'Q3 रिव्यू बाकी। नए SKU लॉन्च ब्रीफिंग आवश्यक।',
    lastVisit: '2 weeks ago',
    status: 'pending',
    monthlyVolume: 450000,
    creditStatus: 'Good',
  },
  {
    id: 'd2',
    type: 'distributor',
    name: 'Punjab Crop Solutions',
    nameHi: 'पंजाब क्रॉप सॉल्यूशंस',
    phone: '+91 97777 88888',
    address: 'Focal Point, Jalandhar, Punjab',
    addressHi: 'फोकल पॉइंट, जालंधर, पंजाब',
    aiPriority: 55,
    aiReason: 'Monthly stock reconciliation due.',
    aiReasonHi: 'मासिक स्टॉक मिलान बाकी।',
    lastVisit: '4 days ago',
    status: 'completed',
    monthlyVolume: 320000,
    creditStatus: 'Overdue',
  },
];

const mockAlerts: Alert[] = [
  {
    id: 'a1',
    type: 'pest',
    title: 'Early Pest Emergence Detected',
    titleHi: 'प्रारंभिक कीट उभार का पता चला',
    description: 'Fall Armyworm activity detected in Sonipat region. 15 farmers in your territory at risk.',
    descriptionHi: 'सोनीपत क्षेत्र में फॉल आर्मीवर्म गतिविधि का पता चला। आपके क्षेत्र के 15 किसान जोखिम में।',
    severity: 'high',
    timestamp: '30 mins ago',
    entityId: 'f1',
  },
  {
    id: 'a2',
    type: 'demand',
    title: 'Sudden Demand Spike - Ampligo',
    titleHi: 'अचानक मांग वृद्धि - Ampligo',
    description: 'Ampligo demand up 45% in Karnal district. 3 retailers running low.',
    descriptionHi: 'करनाल जिले में Ampligo की मांग 45% बढ़ी। 3 रिटेलर्स का स्टॉक कम।',
    severity: 'high',
    timestamp: '1 hour ago',
    entityId: 'r1',
  },
  {
    id: 'a3',
    type: 'competitor',
    title: 'Competitor Stock-out Alert',
    titleHi: 'प्रतियोगी स्टॉक-आउट अलर्ट',
    description: 'UPL fungicide out of stock at 5 retailers in Ludhiana. Cross-sell opportunity.',
    descriptionHi: 'लुधियाना के 5 रिटेलर्स पर UPL फफूंदनाशक का स्टॉक खत्म। क्रॉस-सेल का मौका।',
    severity: 'medium',
    timestamp: '2 hours ago',
  },
  {
    id: 'a4',
    type: 'weather',
    title: 'Heavy Rain Forecast',
    titleHi: 'भारी बारिश का पूर्वानुमान',
    description: 'Heavy rainfall expected in next 48 hours. Advise farmers on fungicide application timing.',
    descriptionHi: 'अगले 48 घंटों में भारी बारिश की उम्मीद। किसानों को फफूंदनाशक छिड़काव समय पर सलाह दें।',
    severity: 'medium',
    timestamp: '3 hours ago',
  },
  {
    id: 'a5',
    type: 'price',
    title: 'Price Revision - Cruiser',
    titleHi: 'मूल्य संशोधन - Cruiser',
    description: 'Cruiser seed treatment 8% price increase effective next week. Push current stock.',
    descriptionHi: 'Cruiser बीज उपचार में अगले सप्ताह से 8% मूल्य वृद्धि। वर्तमान स्टॉक बेचें।',
    severity: 'low',
    timestamp: '5 hours ago',
  },
];

const mockWeather: Weather = {
  temp: 32,
  condition: 'Partly Cloudy',
  conditionHi: 'आंशिक बादल',
  humidity: 65,
  advisory: 'Good conditions for field visits. Carry water.',
  advisoryHi: 'फील्ड विज़िट के लिए अच्छी स्थिति। पानी साथ रखें।',
};

const mockDailyTarget: DailyTarget = {
  visits: { current: 4, target: 8 },
  orders: { current: 2, target: 5 },
  revenue: { current: 45000, target: 100000 },
};

const mockProducts: Product[] = [
  {
    id: 'p1', name: 'Ampligo 150ml', nameHi: 'एम्प्लीगो 150ml',
    category: 'Insecticide', categoryHi: 'कीटनाशक', price: '₹680',
    description: 'Broad-spectrum insecticide for Fall Armyworm & Bollworm',
    descriptionHi: 'फॉल आर्मीवर्म और बॉलवर्म नियंत्रण के लिए कीटनाशक',
    inStock: true, offlineAvailable: true,
  },
  {
    id: 'p2', name: 'Cruiser 600FS', nameHi: 'क्रूजर 600FS',
    category: 'Seed Treatment', categoryHi: 'बीज उपचार', price: '₹1,250',
    description: 'Systemic seed treatment for sucking pest protection',
    descriptionHi: 'रस चूसने वाले कीटों से सुरक्षा के लिए बीज उपचार',
    inStock: true, offlineAvailable: true,
  },
  {
    id: 'p3', name: 'Amistar Top', nameHi: 'अमिस्टार टॉप',
    category: 'Fungicide', categoryHi: 'फफूंदनाशक', price: '₹950',
    description: 'Dual-action fungicide for disease control',
    descriptionHi: 'रोग नियंत्रण के लिए दोहरी-क्रिया फफूंदनाशक',
    inStock: true, offlineAvailable: true,
  },
  {
    id: 'p4', name: 'Proclaim 5SG', nameHi: 'प्रोक्लेम 5SG',
    category: 'Insecticide', categoryHi: 'कीटनाशक', price: '₹520',
    description: 'Selective insecticide for lepidopteran pests',
    descriptionHi: 'लेपिडोप्टेरन कीट प्रबंधन के लिए कीटनाशक',
    inStock: false, offlineAvailable: true,
  },
  {
    id: 'p5', name: 'Score 250EC', nameHi: 'स्कोर 250EC',
    category: 'Fungicide', categoryHi: 'फफूंदनाशक', price: '₹780',
    description: 'Systemic fungicide for powdery mildew and rust',
    descriptionHi: 'पाउडरी मिल्ड्यू और रस्ट नियंत्रण के लिए फफूंदनाशक',
    inStock: true, offlineAvailable: true,
  },
  {
    id: 'p6', name: 'Alika ZC', nameHi: 'अलिका ZC',
    category: 'Insecticide', categoryHi: 'कीटनाशक', price: '₹420',
    description: 'Combination insecticide for multiple pest control in paddy',
    descriptionHi: 'धान में बहु-कीट नियंत्रण के लिए कीटनाशक',
    inStock: true, offlineAvailable: false,
  },
  {
    id: 'p7', name: 'Actara 25WG', nameHi: 'एक्टारा 25WG',
    category: 'Insecticide', categoryHi: 'कीटनाशक', price: '₹340',
    description: 'Systemic insecticide for whitefly and jassid control',
    descriptionHi: 'सफेद मक्खी और जैसिड नियंत्रण के लिए कीटनाशक',
    inStock: true, offlineAvailable: true,
  },
  {
    id: 'p8', name: 'Dynamo', nameHi: 'डायनमो',
    category: 'Herbicide', categoryHi: 'शाकनाशी', price: '₹560',
    description: 'Pre-emergence herbicide for weed management',
    descriptionHi: 'खरपतवार प्रबंधन के लिए शाकनाशी',
    inStock: true, offlineAvailable: true,
  },
];

// ==================== CONTEXT ==
const GlobalContext = createContext<GlobalContextType | undefined>(undefined);

export const GlobalProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Core States
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isOffline, setIsOffline] = useState(false);
  const [pendingSyncCount, setPendingSyncCount] = useState(3);
  const [language, setLanguage] = useState<Language>('en');
  const [hasFetched, setHasFetched] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  // Field-Reality UX
  const [sunlightMode, setSunlightMode] = useState(false);
  const [batterySaverMode, setBatterySaverMode] = useState(false);
  
  // Data
  const [entities, setEntities] = useState<Entity[]>(mockEntities);
  const [alerts] = useState<Alert[]>(mockAlerts);
  const [dailyTarget, setDailyTarget] = useState<DailyTarget>(mockDailyTarget);
  const [weather] = useState<Weather>(mockWeather);
  const [products] = useState<Product[]>(mockProducts);

  // Backend Integration
  useEffect(() => {
    if (isAuthenticated && !isOffline && !hasFetched) {
      setIsLoading(true);
      const syncWithBackend = async () => {
        try {
          // Fetch Dashboard
          const dashRes = await fetchDashboardData();
          if (dashRes?.success) {
            setDailyTarget(dashRes.data.dailyTarget);
            // Optionally merge alerts, but mock alerts look better for demo right now
          }

          // Fetch Sync Data (Retailers/Territories)
          const syncRes = await fetchSyncData();
          if (syncRes?.success && syncRes.data.retailers) {
            console.log('Successfully synced with MongoDB:', syncRes.data.retailers.length, 'retailers.');
          }

          // Fetch Dynamic Route (AI Priority List)
          const routeRes = await fetchDynamicRoute();
          if (routeRes?.success && routeRes.data.length > 0) {
            const dynamicRetailers = routeRes.data.map((r: any) => ({
              id: r.retailer_id,
              type: 'retailer' as EntityType,
              name: `Retailer ${r.retailer_id}`,
              nameHi: `रिटेलर ${r.retailer_id}`,
              phone: '+91 98765 43210',
              address: `${r.tehsil}, ${r.district}`,
              addressHi: `${r.tehsil}, ${r.district} (Hindi)`,
              aiPriority: r.aiPriorityScore,
              aiReason: r.explainableWhy,
              aiReasonHi: r.explainableWhy, // Using same for demo if backend doesn't translate
              lastVisit: 'Syncing...',
              status: 'pending' as VisitStatus,
              inventoryHealth: Math.floor(Math.random() * 100),
              pendingOrders: 0,
              territoryId: r.territory_id,
              tehsil: r.tehsil
            }));
            
            // Replace mock retailers with real backend dynamic route retailers
            setEntities(prev => [
              ...dynamicRetailers,
              ...prev.filter(e => e.type !== 'retailer')
            ]);
            console.log('Dynamic Route injected into UI with', dynamicRetailers.length, 'visits.');
          }
          
          setHasFetched(true); // Ensure we only fetch once!
        } catch (error) {
          console.error("Backend integration error:", error);
        } finally {
          setIsLoading(false);
        }
      };
      syncWithBackend();
    } else if (isAuthenticated && isOffline && !hasFetched) {
      setIsLoading(false);
    }
  }, [isAuthenticated, isOffline, hasFetched]);

  // Translation function
  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  // Mark visit as complete with outcomes
  const markVisitComplete = async (entityId: string, outcomes?: VisitOutcome) => {
    setEntities(prev => 
      prev.map(e => 
        e.id === entityId ? { ...e, status: 'completed' as VisitStatus } : e
      )
    );
    setDailyTarget(prev => ({
      ...prev,
      visits: { ...prev.visits, current: prev.visits.current + 1 },
      orders: outcomes?.orderPlaced 
        ? { ...prev.orders, current: prev.orders.current + 1 } 
        : prev.orders,
      revenue: outcomes?.orderPlaced 
        ? { ...prev.revenue, current: prev.revenue.current + 8200 } 
        : prev.revenue,
    }));
    
    // Post to Backend
    if (!isOffline) {
      const entity = getEntityById(entityId);
      await postVisitLog({
        territoryId: entity?.territoryId || 'TERR_123',
        visitTehsil: entity?.tehsil || 'Unknown',
        isClosed: outcomes?.shopClosed || false,
        outcomes: JSON.stringify(outcomes),
        competitorActivity: outcomes?.competitorNotes || '',
        productRecommended: 'Based on AI pitch'
      });
      console.log('Visit logged to backend successfully.');
    } else {
      setPendingSyncCount(prev => prev + 1);
    }
  };

  // Get entity by ID
  const getEntityById = (id: string): Entity | undefined => {
    return entities.find(e => e.id === id);
  };

  // Get AI Recommendation based on entity
  const getAIRecommendation = (entity: Entity): AIRecommendation => {
    const recommendations: Record<EntityType, AIRecommendation> = {
      retailer: {
        productToPitch: 'Ampligo 150ml + Cruiser 600FS',
        productToPitchHi: 'Ampligo 150ml + Cruiser 600FS',
        promotionalMechanic: 'Buy 10 Get 1 Free scheme active till month-end',
        promotionalMechanicHi: 'महीने के अंत तक 10 खरीदें 1 मुफ्त पाएं योजना सक्रिय',
        agronomicAdvice: 'Recommend Ampligo for Fall Armyworm control in maize',
        agronomicAdviceHi: 'मक्का में फॉल आर्मीवर्म नियंत्रण के लिए Ampligo की सिफारिश करें',
        explainableAI: 'Based on: Low inventory (25%), pest alert in area, competitor stock-out, and historical high conversion rate (78%)',
        explainableAIHi: 'आधार: कम इन्वेंटरी (25%), क्षेत्र में कीट अलर्ट, प्रतियोगी स्टॉक-आउट, और ऐतिहासिक उच्च रूपांतरण दर (78%)',
      },
      farmer: {
        productToPitch: 'Proclaim 5SG + Amistar Top',
        productToPitchHi: 'Proclaim 5SG + Amistar Top',
        promotionalMechanic: 'Free soil testing with purchase above ₹5000',
        promotionalMechanicHi: '₹5000 से ऊपर की खरीद पर मुफ्त मिट्टी परीक्षण',
        agronomicAdvice: 'NDVI indicates early stress. Apply foliar spray + check for aphid infestation',
        agronomicAdviceHi: 'NDVI प्रारंभिक तनाव इंगित करता है। फोलियर स्प्रे लगाएं + एफिड संक्रमण की जांच करें',
        explainableAI: 'Based on: Crop health score (45%), nearby pest detection, crop stage (tillering), weather forecast (rain in 48hrs)',
        explainableAIHi: 'आधार: फसल स्वास्थ्य स्कोर (45%), पास में कीट पहचान, फसल चरण (टिलरिंग), मौसम पूर्वानुमान (48 घंटे में बारिश)',
      },
      distributor: {
        productToPitch: 'New Fungicide Range + Season Stock',
        productToPitchHi: 'नई फफूंदनाशक रेंज + सीजन स्टॉक',
        promotionalMechanic: '15% margin boost on new SKUs for first month',
        promotionalMechanicHi: 'नए SKU पर पहले महीने 15% मार्जिन बूस्ट',
        agronomicAdvice: 'Train retailers on integrated pest management protocols',
        agronomicAdviceHi: 'एकीकृत कीट प्रबंधन प्रोटोकॉल पर रिटेलर्स को प्रशिक्षित करें',
        explainableAI: 'Based on: Q3 review pending, territory demand up 23%, new product launch timing, credit status (Good)',
        explainableAIHi: 'आधार: Q3 रिव्यू बाकी, क्षेत्र की मांग 23% बढ़ी, नए उत्पाद लॉन्च का समय, क्रेडिट स्थिति (अच्छी)',
      },
    };
    return recommendations[entity.type];
  };

  // Logout
  const logout = () => {
    setIsAuthenticated(false);
    setHasFetched(false); // Reset so it fetches on next login
  };

  return (
    <GlobalContext.Provider
      value={{
        isAuthenticated,
        setIsAuthenticated,
        isOffline,
        setIsOffline,
        isLoading,
        pendingSyncCount,
        setPendingSyncCount,
        language,
        setLanguage,
        t,
        sunlightMode,
        setSunlightMode,
        batterySaverMode,
        setBatterySaverMode,
        entities,
        setEntities,
        alerts,
        dailyTarget,
        setDailyTarget,
        weather,
        products,
        markVisitComplete,
        getEntityById,
        getAIRecommendation,
        logout,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export const useGlobal = (): GlobalContextType => {
  const context = useContext(GlobalContext);
  if (!context) {
    throw new Error('useGlobal must be used within a GlobalProvider');
  }
  return context;
};

export default GlobalContext;
