import { createContext, useContext, useReducer, useCallback } from 'react';
import { CITIES, getCoverage, DISRUPTION_TYPES, checkFraud, generateId } from '../lib/data';

const AppContext = createContext(null);

const initialState = {
  // Auth
  user: null,
  isAuthenticated: false,
  isAdmin: false,
  onboardingComplete: false,

  // Worker profile
  profile: {
    name: '',
    city: '',
    platform: '',
    deliveryType: '',
  },

  // Policy
  policy: {
    active: false,
    premium: 0,
    coverage: 0,
    startDate: null,
  },

  // Earnings
  earnings: {
    totalProtected: 0,
    totalPayouts: 0,
  },

  // Claims
  claims: [],

  // Payouts
  payouts: [],

  // Weather / Disruption simulation
  currentWeather: null,
  activeDisruption: null,
  alerts: [],

  // Simulation state
  isSimulating: false,

  // All users (admin)
  allUsers: [
    { id: 'u1', name: 'Rahul Sharma', city: 'Mumbai', platform: 'Zomato', policyActive: true, claims: 2 },
    { id: 'u2', name: 'Priya Nair', city: 'Chennai', platform: 'Swiggy', policyActive: true, claims: 1 },
    { id: 'u3', name: 'Arjun Patel', city: 'Delhi', platform: 'Amazon', policyActive: false, claims: 0 },
    { id: 'u4', name: 'Sneha Gupta', city: 'Bangalore', platform: 'Zepto', policyActive: true, claims: 3 },
    { id: 'u5', name: 'Vikram Joshi', city: 'Pune', platform: 'Zomato', policyActive: true, claims: 1 },
    { id: 'u6', name: 'Ananya Reddy', city: 'Hyderabad', platform: 'Swiggy', policyActive: true, claims: 0 },
  ],
};

function reducer(state, action) {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        isAdmin: action.payload.email === 'admin@insuregig.ai',
      };

    case 'LOGOUT':
      return { ...initialState };

    case 'SET_PROFILE': {
      const city = action.payload.city;
      const cityData = CITIES[city] || { premium: 25 };
      return {
        ...state,
        profile: action.payload,
        onboardingComplete: true,
        policy: {
          active: true,
          premium: cityData.premium,
          coverage: getCoverage(cityData.premium),
          startDate: Date.now(),
        },
        earnings: {
          totalProtected: getCoverage(cityData.premium),
          totalPayouts: 0,
        },
      };
    }

    case 'SET_WEATHER':
      return { ...state, currentWeather: action.payload };

    case 'START_SIMULATION':
      return { ...state, isSimulating: true };

    case 'TRIGGER_DISRUPTION': {
      const disruption = action.payload;
      const alert = {
        id: generateId(),
        type: disruption.id,
        label: disruption.label,
        icon: disruption.icon,
        timestamp: Date.now(),
        message: `⚠️ ${disruption.label} Detected – Deliveries Paused`,
      };
      return {
        ...state,
        activeDisruption: disruption,
        alerts: [alert, ...state.alerts].slice(0, 10),
      };
    }

    case 'ADD_CLAIM': {
      const claim = action.payload;
      const fraudResult = checkFraud(claim, state.claims);
      const claimWithFraud = {
        ...claim,
        fraudCheck: fraudResult,
        status: 'Processing',
      };
      return {
        ...state,
        claims: [claimWithFraud, ...state.claims],
      };
    }

    case 'APPROVE_CLAIM': {
      const claimId = action.payload;
      const updatedClaims = state.claims.map(c =>
        c.id === claimId ? { ...c, status: 'Approved' } : c
      );
      const approvedClaim = updatedClaims.find(c => c.id === claimId);
      const payout = approvedClaim ? {
        id: generateId(),
        claimId,
        amount: approvedClaim.amount,
        timestamp: Date.now(),
        method: 'UPI Instant Transfer',
      } : null;

      return {
        ...state,
        claims: updatedClaims,
        payouts: payout ? [payout, ...state.payouts] : state.payouts,
        earnings: {
          ...state.earnings,
          totalPayouts: state.earnings.totalPayouts + (approvedClaim?.amount || 0),
        },
        isSimulating: false,
        activeDisruption: null,
      };
    }

    case 'CLEAR_DISRUPTION':
      return { ...state, activeDisruption: null, isSimulating: false };

    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const login = useCallback((email, password) => {
    dispatch({
      type: 'LOGIN',
      payload: { email, id: generateId() },
    });
  }, []);

  const logout = useCallback(() => {
    dispatch({ type: 'LOGOUT' });
  }, []);

  const setProfile = useCallback((profile) => {
    dispatch({ type: 'SET_PROFILE', payload: profile });
  }, []);

  const simulateDisruption = useCallback((disruptionType) => {
    const disruption = DISRUPTION_TYPES.find(d => d.id === disruptionType) || DISRUPTION_TYPES[0];
    dispatch({ type: 'START_SIMULATION' });

    // Step 1: trigger disruption alert
    setTimeout(() => {
      dispatch({ type: 'TRIGGER_DISRUPTION', payload: disruption });
    }, 800);

    // Step 2: auto-generate claim
    setTimeout(() => {
      const payoutAmount = Math.round(state.policy.coverage * disruption.payoutPct);
      const claim = {
        id: generateId(),
        type: disruption.id,
        label: disruption.label,
        icon: disruption.icon,
        amount: payoutAmount,
        timestamp: Date.now(),
        city: state.profile.city,
        userCity: state.profile.city,
      };
      dispatch({ type: 'ADD_CLAIM', payload: claim });

      // Step 3: auto-approve after processing
      setTimeout(() => {
        dispatch({ type: 'APPROVE_CLAIM', payload: claim.id });
      }, 2500);
    }, 2000);
  }, [state.policy.coverage, state.profile.city]);

  const value = {
    ...state,
    login,
    logout,
    setProfile,
    simulateDisruption,
    dispatch,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
}
