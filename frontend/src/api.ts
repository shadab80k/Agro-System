// src/api.ts
const API_BASE = 'http://192.168.1.4:5000/api';

// For the hackathon demo, we'll hardcode a representative ID that exists in the DB
const REP_ID = 'REP_0001';

// Timeout wrapper — abort fetch after 5 seconds to avoid hanging
const fetchWithTimeout = async (url: string, options?: RequestInit, timeoutMs = 5000) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    clearTimeout(timer);
    return response;
  } catch (err) {
    clearTimeout(timer);
    throw err;
  }
};

export const fetchSyncData = async () => {
  try {
    const response = await fetchWithTimeout(`${API_BASE}/sync/${REP_ID}`);
    const data = await response.json();
    return data;
  } catch (error) {
    // Silent warn — backend not available, app uses mock data gracefully
    console.warn('[API] Sync data unavailable — using offline mock data.');
    return null;
  }
};

export const fetchDashboardData = async () => {
  try {
    const response = await fetchWithTimeout(`${API_BASE}/dashboard/${REP_ID}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.warn('[API] Dashboard data unavailable — using offline mock data.');
    return null;
  }
};

export const fetchDynamicRoute = async () => {
  try {
    const response = await fetchWithTimeout(`${API_BASE}/dynamic-route/${REP_ID}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.warn('[API] Dynamic route unavailable — using offline mock data.');
    return null;
  }
};

export const fetchProfile360 = async (retailerId: string) => {
  try {
    const response = await fetchWithTimeout(`${API_BASE}/visit/profile360/${retailerId}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.warn(`[API] Profile360 for ${retailerId} unavailable.`);
    return null;
  }
};

export const postVisitLog = async (payload: any) => {
  try {
    const response = await fetchWithTimeout(`${API_BASE}/visit/logger`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        repId: REP_ID,
        ...payload
      }),
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.warn('[API] Visit log failed — will sync when online.');
    return null;
  }
};
