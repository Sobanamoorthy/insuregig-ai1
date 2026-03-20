import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { CITIES, DISRUPTION_TYPES, formatCurrency, formatTime } from '../lib/data';
import { toast } from 'sonner';
import {
  Shield, TrendingUp, AlertTriangle, CloudRain, CheckCircle2, Clock, DollarSign,
  Activity, LogOut, Zap, ChevronRight, Wallet, Bell, BarChart3,
  Home, FileText, Settings, User, CreditCard, Flame, Wind,
} from 'lucide-react';

// Sidebar for desktop
function Sidebar({ active, onNav }) {
  const { logout, profile } = useApp();
  const navItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard' },
    { id: 'claims',    icon: FileText, label: 'Claims' },
    { id: 'payouts',   icon: Wallet, label: 'Payouts' },
    { id: 'settings',  icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="sidebar hidden lg:flex flex-col w-64 min-h-screen p-4">
      <div className="flex items-center gap-3 px-3 py-4 mb-6">
        <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
          <Shield className="w-5 h-5 text-indigo-300" />
        </div>
        <div>
          <span className="text-white font-bold text-lg">InSureGig AI</span>
          <p className="text-indigo-300 text-xs">{profile.name}</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => onNav(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
              active === item.id
                ? 'bg-white/10 text-white shadow-lg'
                : 'text-indigo-300 hover:bg-white/5 hover:text-white'
            }`}
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </button>
        ))}
      </nav>

      <button
        onClick={logout}
        className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-300 hover:bg-red-500/10 transition-all mt-4"
      >
        <LogOut className="w-5 h-5" />
        Sign Out
      </button>
    </div>
  );
}

// Mobile bottom nav
function MobileNav({ active, onNav }) {
  const items = [
    { id: 'dashboard', icon: Home, label: 'Home' },
    { id: 'claims',    icon: FileText, label: 'Claims' },
    { id: 'payouts',   icon: Wallet, label: 'Payouts' },
    { id: 'settings',  icon: User, label: 'Profile' },
  ];

  return (
    <div className="bottom-nav lg:hidden">
      {items.map(item => (
        <button
          key={item.id}
          onClick={() => onNav(item.id)}
          className={`flex flex-col items-center gap-0.5 px-3 py-1 ${
            active === item.id ? 'text-indigo-600' : 'text-slate-400'
          }`}
        >
          <item.icon className="w-5 h-5" />
          <span className="text-[10px] font-medium">{item.label}</span>
        </button>
      ))}
    </div>
  );
}

// Risk badge
function RiskBadge({ city }) {
  const data = CITIES[city];
  if (!data) return null;
  const colors = {
    High:   { bg: 'bg-red-100', text: 'text-red-700', dot: 'bg-red-500' },
    Medium: { bg: 'bg-amber-100', text: 'text-amber-700', dot: 'bg-amber-500' },
    Low:    { bg: 'bg-green-100', text: 'text-green-700', dot: 'bg-green-500' },
  };
  const c = colors[data.risk];
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${c.bg} ${c.text}`}>
      <span className={`w-2 h-2 rounded-full ${c.dot}`} />
      {data.risk} Risk
    </span>
  );
}

// Policy Card
function PolicyCard() {
  const { policy, profile } = useApp();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-6 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, #6366f1, transparent)', transform: 'translate(30%, -30%)' }} />
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Your Policy</h3>
        <span className={`badge ${policy.active ? 'badge-success' : 'badge-danger'}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${policy.active ? 'bg-green-600' : 'bg-red-600'}`} />
          {policy.active ? 'Active' : 'Inactive'}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-2xl font-bold text-slate-900">{formatCurrency(policy.coverage)}</p>
          <p className="text-xs text-slate-500 mt-0.5">Coverage Amount</p>
        </div>
        <div>
          <p className="text-2xl font-bold text-indigo-600">{formatCurrency(policy.premium)}<span className="text-sm text-slate-400">/wk</span></p>
          <p className="text-xs text-slate-500 mt-0.5">Weekly Premium</p>
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MapPinIcon className="w-4 h-4 text-slate-400" />
          <span className="text-sm text-slate-600">{profile.city}</span>
        </div>
        <RiskBadge city={profile.city} />
      </div>
    </motion.div>
  );
}

function MapPinIcon(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  );
}

// Earnings Card
function EarningsCard() {
  const { earnings, payouts } = useApp();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="glass-card p-6 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, #22c55e, transparent)', transform: 'translate(30%, -30%)' }} />
      <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Earnings Protected</h3>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-2xl font-bold text-slate-900">{formatCurrency(earnings.totalProtected)}</p>
          <p className="text-xs text-slate-500 mt-0.5">Total Protected</p>
        </div>
        <div>
          <p className="text-2xl font-bold text-green-600">{formatCurrency(earnings.totalPayouts)}</p>
          <p className="text-xs text-slate-500 mt-0.5">Payouts Received</p>
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-2">
        <TrendingUp className="w-4 h-4 text-green-500" />
        <span className="text-sm text-slate-600">{payouts.length} payouts processed</span>
      </div>
    </motion.div>
  );
}

// Disruption Alert Banner
function AlertBanner() {
  const { activeDisruption, alerts } = useApp();
  if (!activeDisruption && alerts.length === 0) return null;

  const current = activeDisruption
    ? { icon: activeDisruption.icon, message: `⚠️ ${activeDisruption.label} Detected – Deliveries Paused`, type: 'danger' }
    : { icon: alerts[0]?.icon, message: alerts[0]?.message, type: 'warning' };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className={`alert-banner ${current.type} mb-4`}
    >
      <span className="text-xl">{current.icon}</span>
      <span className="flex-1">{current.message}</span>
      <Bell className="w-4 h-4 animate-pulse" />
    </motion.div>
  );
}

// Simulate Disruption Button
function SimulateButton() {
  const { simulateDisruption, isSimulating, policy } = useApp();
  const [showMenu, setShowMenu] = useState(false);

  const handleSimulate = (type) => {
    setShowMenu(false);
    simulateDisruption(type);
    toast.info(`🌧️ Simulating ${DISRUPTION_TYPES.find(d => d.id === type)?.label}...`, {
      description: 'Automatic claim will be generated shortly.',
    });

    // Show payout toast after the full cycle
    setTimeout(() => {
      const disruption = DISRUPTION_TYPES.find(d => d.id === type);
      const amount = Math.round(policy.coverage * disruption.payoutPct);
      toast.success(`✅ Claim Approved – ${formatCurrency(amount)} Credited`, {
        description: 'Payout processed via UPI Instant Transfer.',
      });
    }, 5500);
  };

  return (
    <div className="relative">
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setShowMenu(!showMenu)}
        disabled={isSimulating}
        id="simulate-btn"
        className={`w-full btn-danger flex items-center justify-center gap-2 py-3.5 text-base ${
          isSimulating ? 'opacity-60 cursor-wait' : ''
        }`}
      >
        {isSimulating ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Processing Simulation...
          </>
        ) : (
          <>
            <Zap className="w-5 h-5" />
            Simulate Disruption
          </>
        )}
      </motion.button>

      <AnimatePresence>
        {showMenu && !isSimulating && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            className="absolute top-full left-0 right-0 mt-2 glass-card p-2 z-20 shadow-xl"
          >
            {DISRUPTION_TYPES.map(d => (
              <button
                key={d.id}
                onClick={() => handleSimulate(d.id)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-50 transition-colors text-left"
              >
                <span className="text-xl">{d.icon}</span>
                <div>
                  <div className="text-sm font-medium text-slate-900">{d.label}</div>
                  <div className="text-xs text-slate-500">Payout: {Math.round(d.payoutPct * 100)}% of coverage</div>
                </div>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Claim Card
function ClaimCard({ claim }) {
  const statusColors = {
    Processing: 'badge-processing',
    Approved:   'badge-success',
    Rejected:   'badge-danger',
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex items-center gap-4 p-4 rounded-xl bg-white border border-slate-100 hover:shadow-md transition-shadow"
    >
      <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-xl">
        {claim.icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-semibold text-slate-900">{claim.label}</h4>
          <span className={`badge ${statusColors[claim.status]}`}>{claim.status}</span>
        </div>
        <div className="flex items-center gap-3 mt-1">
          <span className="text-xs text-slate-500">{formatTime(claim.timestamp)}</span>
          <span className="text-sm font-bold text-slate-900">{formatCurrency(claim.amount)}</span>
        </div>
        <div className="mt-1.5">
          <span className={`text-xs font-medium ${claim.fraudCheck?.passed ? 'text-green-600' : 'text-amber-600'}`}>
            {claim.fraudCheck?.passed ? '✓ Fraud Check: Passed' : '⚠ Fraud Check: Flagged'}
          </span>
          {!claim.fraudCheck?.passed && claim.fraudCheck?.flags?.length > 0 && (
            <p className="text-xs text-amber-500 mt-0.5">{claim.fraudCheck.flags[0]}</p>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// Payout Card
function PayoutCard({ payout }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex items-center gap-4 p-4 rounded-xl bg-white border border-slate-100"
    >
      <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
        <CreditCard className="w-5 h-5 text-green-600" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-semibold text-green-700">{formatCurrency(payout.amount)}</h4>
          <span className="badge badge-success">Credited</span>
        </div>
        <div className="flex items-center gap-3 mt-1">
          <span className="text-xs text-slate-500">{formatTime(payout.timestamp)}</span>
          <span className="text-xs text-slate-400">{payout.method}</span>
        </div>
      </div>
    </motion.div>
  );
}

// Settings view (simple)
function SettingsView() {
  const { profile, policy, logout } = useApp();
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-slate-900">Profile & Settings</h2>
      <div className="glass-card p-6 space-y-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-indigo-100 flex items-center justify-center">
            <User className="w-8 h-8 text-indigo-600" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">{profile.name}</h3>
            <p className="text-sm text-slate-500">{profile.platform} • {profile.deliveryType} Delivery</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
          <div>
            <p className="text-xs text-slate-500">City</p>
            <p className="font-medium text-slate-900">{profile.city}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Policy Status</p>
            <p className="font-medium text-green-600">{policy.active ? 'Active' : 'Inactive'}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Weekly Premium</p>
            <p className="font-medium text-slate-900">{formatCurrency(policy.premium)}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Coverage</p>
            <p className="font-medium text-slate-900">{formatCurrency(policy.coverage)}</p>
          </div>
        </div>
      </div>
      <button onClick={logout} className="btn-danger flex items-center gap-2 w-full justify-center py-3">
        <LogOut className="w-4 h-4" /> Sign Out
      </button>
    </div>
  );
}

// Main Dashboard Page
export default function DashboardPage() {
  const { claims, payouts, profile } = useApp();
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar active={activeTab} onNav={setActiveTab} />

      <main className="flex-1 p-4 lg:p-8 pb-24 lg:pb-8 overflow-auto">
        {/* Header */}
        <div className="mb-6">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h1 className="text-2xl lg:text-3xl font-bold text-slate-900">
              {activeTab === 'dashboard' && `Welcome, ${profile.name} 👋`}
              {activeTab === 'claims' && 'Your Claims'}
              {activeTab === 'payouts' && 'Payout History'}
              {activeTab === 'settings' && 'Settings'}
            </h1>
            {activeTab === 'dashboard' && (
              <p className="text-slate-500 mt-1">Here&apos;s your insurance overview</p>
            )}
          </motion.div>
        </div>

        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Alert Banner */}
            <AnimatePresence>
              <AlertBanner />
            </AnimatePresence>

            {/* Top Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <PolicyCard />
              <EarningsCard />
            </div>

            {/* AI Risk + Simulate */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                className="glass-card p-6">
                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">AI Risk Level</h3>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                    <Activity className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <RiskBadge city={profile.city} />
                    <p className="text-xs text-slate-500 mt-2">Based on your city&apos;s climate & disruption history</p>
                  </div>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                className="glass-card p-6">
                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">
                  Trigger Simulation
                </h3>
                <p className="text-xs text-slate-500 mb-3">
                  Test the parametric trigger system with a mock disruption event
                </p>
                <SimulateButton />
              </motion.div>
            </div>

            {/* Recent Claims */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-bold text-slate-900">Recent Claims</h3>
                {claims.length > 0 && (
                  <button onClick={() => setActiveTab('claims')} className="text-sm text-indigo-600 font-medium flex items-center gap-1">
                    View All <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
              {claims.length === 0 ? (
                <div className="glass-card p-8 text-center">
                  <CloudRain className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                  <p className="text-slate-500 text-sm">No claims yet. Use the simulation above to trigger one!</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {claims.slice(0, 3).map(claim => (
                    <ClaimCard key={claim.id} claim={claim} />
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        )}

        {activeTab === 'claims' && (
          <div className="space-y-3">
            {claims.length === 0 ? (
              <div className="glass-card p-12 text-center">
                <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="text-slate-500">No claims generated yet</p>
                <p className="text-sm text-slate-400 mt-1">Claims are auto-generated when disruptions are detected</p>
              </div>
            ) : (
              claims.map(claim => <ClaimCard key={claim.id} claim={claim} />)
            )}
          </div>
        )}

        {activeTab === 'payouts' && (
          <div className="space-y-3">
            {payouts.length === 0 ? (
              <div className="glass-card p-12 text-center">
                <Wallet className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="text-slate-500">No payouts yet</p>
                <p className="text-sm text-slate-400 mt-1">Payouts are issued automatically after claims are approved</p>
              </div>
            ) : (
              payouts.map(payout => <PayoutCard key={payout.id} payout={payout} />)
            )}
          </div>
        )}

        {activeTab === 'settings' && <SettingsView />}
      </main>

      <MobileNav active={activeTab} onNav={setActiveTab} />
    </div>
  );
}
