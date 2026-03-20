// City risk profiles and premium calculation
export const CITIES = {
  Mumbai:    { risk: 'High',   premium: 40, color: '#ef4444' },
  Chennai:   { risk: 'High',   premium: 40, color: '#ef4444' },
  Delhi:     { risk: 'Medium', premium: 30, color: '#f59e0b' },
  Bangalore: { risk: 'Medium', premium: 30, color: '#f59e0b' },
  Pune:      { risk: 'Low',    premium: 20, color: '#22c55e' },
  Hyderabad: { risk: 'Low',    premium: 20, color: '#22c55e' },
};

export const PLATFORMS = ['Zomato', 'Swiggy', 'Amazon', 'Zepto'];
export const DELIVERY_TYPES = ['Food', 'E-Commerce', 'Grocery'];

export const getCoverage = (premium) => premium * 8;

// Disruption types
export const DISRUPTION_TYPES = [
  { id: 'heavy_rain',   label: 'Heavy Rain',       icon: '🌧️', payoutPct: 1.0  },
  { id: 'flood',        label: 'Flooding',          icon: '🌊', payoutPct: 1.0  },
  { id: 'pollution',    label: 'High AQI (>300)',   icon: '😷', payoutPct: 0.75 },
  { id: 'heatwave',     label: 'Extreme Heat',      icon: '🔥', payoutPct: 0.75 },
  { id: 'curfew',       label: 'Curfew / Bandh',    icon: '🚫', payoutPct: 1.0  },
  { id: 'storm',        label: 'Cyclone Warning',   icon: '🌀', payoutPct: 1.0  },
];

// Mock weather data per city
export const getMockWeather = (city) => {
  const base = {
    temperature: 28 + Math.floor(Math.random() * 10),
    humidity: 60 + Math.floor(Math.random() * 30),
    aqi: 80 + Math.floor(Math.random() * 100),
    rainfall: Math.floor(Math.random() * 20),
    windSpeed: 5 + Math.floor(Math.random() * 25),
  };
  return base;
};

// Fraud detection rules
export const checkFraud = (claim, existingClaims) => {
  const flags = [];

  // Check duplicate claims within 24hrs
  const twentyFourHoursAgo = Date.now() - 24 * 60 * 60 * 1000;
  const recentSameType = existingClaims.filter(
    c => c.type === claim.type && c.timestamp > twentyFourHoursAgo && c.id !== claim.id
  );
  if (recentSameType.length > 0) {
    flags.push('Duplicate claim within 24 hours');
  }

  // Check claim frequency cap (max 3/week)
  const oneWeekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const weekClaims = existingClaims.filter(c => c.timestamp > oneWeekAgo);
  if (weekClaims.length >= 3) {
    flags.push('Exceeded 3 claims per week limit');
  }

  // Check location consistency
  if (claim.city && claim.userCity && claim.city !== claim.userCity) {
    flags.push('Location mismatch detected');
  }

  return {
    passed: flags.length === 0,
    flags,
  };
};

// Generate a unique ID
export const generateId = () => Math.random().toString(36).substring(2, 10);

// Format currency
export const formatCurrency = (amount) => `₹${amount.toLocaleString('en-IN')}`;

// Format timestamp
export const formatTime = (ts) => {
  const d = new Date(ts);
  return d.toLocaleString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
};
