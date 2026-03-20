import { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { CITIES, formatCurrency, formatTime } from '../lib/data';
import {
  Shield, Users, FileCheck, AlertTriangle, TrendingDown, LogOut,
  BarChart3, Activity, UserCheck, ChevronRight, MapPin,
} from 'lucide-react';

function StatCard({ icon: Icon, label, value, color, sub }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-5 flex items-center gap-4"
    >
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center`} style={{ background: `${color}15` }}>
        <Icon className="w-6 h-6" style={{ color }} />
      </div>
      <div>
        <p className="text-2xl font-bold text-slate-900">{value}</p>
        <p className="text-xs text-slate-500">{label}</p>
        {sub && <p className="text-xs text-slate-400 mt-0.5">{sub}</p>}
      </div>
    </motion.div>
  );
}

function RiskHeatmap() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="glass-card p-6"
    >
      <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
        <MapPin className="w-5 h-5 text-indigo-600" />
        City Risk Heatmap
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-500 border-b border-slate-100">
              <th className="pb-3 font-semibold">City</th>
              <th className="pb-3 font-semibold">Risk Level</th>
              <th className="pb-3 font-semibold">Premium</th>
              <th className="pb-3 font-semibold">Coverage</th>
              <th className="pb-3 font-semibold">Claims</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(CITIES).map(([city, data], i) => {
              const riskColors = {
                High:   { bg: 'bg-red-100', text: 'text-red-700' },
                Medium: { bg: 'bg-amber-100', text: 'text-amber-700' },
                Low:    { bg: 'bg-green-100', text: 'text-green-700' },
              };
              const rc = riskColors[data.risk];
              const mockClaims = data.risk === 'High' ? 12 + i : data.risk === 'Medium' ? 7 + i : 3 + i;
              return (
                <tr key={city} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                  <td className="py-3 font-medium text-slate-900">{city}</td>
                  <td>
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${rc.bg} ${rc.text}`}>
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: data.color }} />
                      {data.risk}
                    </span>
                  </td>
                  <td className="text-slate-700">{formatCurrency(data.premium)}/wk</td>
                  <td className="text-slate-700">{formatCurrency(data.premium * 8)}</td>
                  <td className="font-semibold text-slate-900">{mockClaims}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

function UserManagement({ users }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="glass-card p-6"
    >
      <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
        <Users className="w-5 h-5 text-indigo-600" />
        User Management
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-500 border-b border-slate-100">
              <th className="pb-3 font-semibold">Name</th>
              <th className="pb-3 font-semibold">City</th>
              <th className="pb-3 font-semibold">Platform</th>
              <th className="pb-3 font-semibold">Policy</th>
              <th className="pb-3 font-semibold">Claims</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                <td className="py-3 font-medium text-slate-900">{user.name}</td>
                <td className="text-slate-700">{user.city}</td>
                <td className="text-slate-700">{user.platform}</td>
                <td>
                  <span className={`badge ${user.policyActive ? 'badge-success' : 'badge-danger'}`}>
                    {user.policyActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="font-semibold text-slate-900">{user.claims}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

function RecentClaims({ claims }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="glass-card p-6"
    >
      <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
        <FileCheck className="w-5 h-5 text-indigo-600" />
        Recent Claims
      </h3>
      {claims.length === 0 ? (
        <div className="text-center py-8">
          <FileCheck className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <p className="text-slate-500 text-sm">No claims have been processed yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {claims.slice(0, 5).map(claim => (
            <div key={claim.id} className="flex items-center gap-3 p-3 rounded-xl bg-white border border-slate-100">
              <span className="text-xl">{claim.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-slate-900">{claim.label}</h4>
                  <span className={`badge ${claim.status === 'Approved' ? 'badge-success' : 'badge-processing'}`}>
                    {claim.status}
                  </span>
                </div>
                <div className="flex items-center gap-3 mt-0.5">
                  <span className="text-xs text-slate-500">{formatTime(claim.timestamp)}</span>
                  <span className="text-sm font-bold">{formatCurrency(claim.amount)}</span>
                  <span className={`text-xs font-medium ${claim.fraudCheck?.passed ? 'text-green-600' : 'text-amber-600'}`}>
                    {claim.fraudCheck?.passed ? '✓ Passed' : '⚠ Flagged'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}

export default function AdminDashboard() {
  const { logout, allUsers, claims } = useApp();

  const totalUsers = allUsers.length;
  const activePolicies = allUsers.filter(u => u.policyActive).length;
  const totalClaims = allUsers.reduce((s, u) => s + u.claims, 0) + claims.length;
  const lossRatio = totalClaims > 0 ? (0.32 + Math.random() * 0.15).toFixed(2) : '0.00';

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <div className="sidebar hidden lg:flex flex-col w-64 min-h-screen p-4">
        <div className="flex items-center gap-3 px-3 py-4 mb-6">
          <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
            <Shield className="w-5 h-5 text-indigo-300" />
          </div>
          <div>
            <span className="text-white font-bold text-lg">InSureGig AI</span>
            <p className="text-indigo-300 text-xs">Admin Portal</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1">
          {[
            { icon: BarChart3, label: 'Overview', active: true },
            { icon: Users, label: 'Users' },
            { icon: FileCheck, label: 'Claims' },
            { icon: Activity, label: 'Risk Analysis' },
          ].map((item, i) => (
            <button
              key={i}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                item.active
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

      {/* Main Content */}
      <main className="flex-1 p-4 lg:p-8 overflow-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-slate-900">Admin Dashboard</h1>
            <p className="text-slate-500 mt-1">System overview and management</p>
          </div>
          <button onClick={logout} className="lg:hidden btn-outline text-sm px-4 py-2 flex items-center gap-1">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard icon={Users} label="Total Users" value={totalUsers} color="#6366f1" />
          <StatCard icon={UserCheck} label="Active Policies" value={activePolicies} color="#22c55e" />
          <StatCard icon={FileCheck} label="Claims Processed" value={totalClaims} color="#f59e0b" />
          <StatCard icon={TrendingDown} label="Loss Ratio" value={lossRatio} color="#ef4444" sub="Claims / Premium" />
        </div>

        {/* Heatmap */}
        <div className="mb-6">
          <RiskHeatmap />
        </div>

        {/* Claims & Users */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RecentClaims claims={claims} />
          <UserManagement users={allUsers} />
        </div>
      </main>
    </div>
  );
}
