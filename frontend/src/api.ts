// src/api.ts
const API_BASE = 'http://192.168.1.4:5000/api';

// For the hackathon demo, we'll hardcode a representative ID that exists in the DB
const REP_ID = 'REP_0001';

export const fetchSyncData = async () => {
  try {
    const response = await fetch(`${API_BASE}/sync/${REP_ID}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Failed to sync data:', error);
    return null;
  }
};

export const fetchDashboardData = async () => {
  try {
    const response = await fetch(`${API_BASE}/dashboard/${REP_ID}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Failed to fetch dashboard data:', error);
    return null;
  }
};

export const fetchDynamicRoute = async () => {
  try {
    const response = await fetch(`${API_BASE}/dynamic-route/${REP_ID}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Failed to fetch dynamic route:', error);
    return null;
  }
};

export const fetchProfile360 = async (retailerId: string) => {
  try {
    const response = await fetch(`${API_BASE}/visit/profile360/${retailerId}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Failed to fetch Profile360 for ${retailerId}:`, error);
    return null;
  }
};

export const postVisitLog = async (payload: any) => {
  try {
    const response = await fetch(`${API_BASE}/visit/logger`, {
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
    console.error('Failed to log visit:', error);
    return null;
  }
};
