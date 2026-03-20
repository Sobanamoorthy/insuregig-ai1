import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { CITIES, PLATFORMS, DELIVERY_TYPES } from '../lib/data';
import {
  User, MapPin, Truck, Package, ChevronRight, ChevronLeft, Check, Shield, Sparkles,
} from 'lucide-react';

const steps = [
  { title: 'Personal Info', icon: User, desc: 'Tell us about yourself' },
  { title: 'Location', icon: MapPin, desc: 'Where do you deliver?' },
  { title: 'Work Details', icon: Truck, desc: 'Your delivery platform' },
];

export default function OnboardingPage() {
  const { setProfile } = useApp();
  const [step, setStep] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [form, setForm] = useState({
    name: '',
    city: '',
    platform: '',
    deliveryType: '',
  });

  const update = (key, val) => setForm(prev => ({ ...prev, [key]: val }));

  const canProceed = () => {
    if (step === 0) return form.name.trim().length > 0;
    if (step === 1) return form.city !== '';
    if (step === 2) return form.platform !== '' && form.deliveryType !== '';
    return false;
  };

  const handleFinish = () => {
    setShowSuccess(true);
    setTimeout(() => {
      setProfile(form);
    }, 2500);
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6"
        style={{ background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #4338ca 100%)' }}>
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className="text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 300 }}
            className="w-24 h-24 mx-auto rounded-full bg-green-500 flex items-center justify-center mb-6"
          >
            <Check className="w-12 h-12 text-white" strokeWidth={3} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-white mb-3">You&apos;re All Set! 🎉</h2>
            <p className="text-indigo-200 text-lg mb-2">Your policy is now active</p>
            <div className="flex items-center justify-center gap-2 mt-4">
              <Sparkles className="w-5 h-5 text-yellow-400" />
              <p className="text-indigo-100 font-medium">
                Coverage: ₹{(CITIES[form.city]?.premium || 25) * 8}/week
              </p>
              <Sparkles className="w-5 h-5 text-yellow-400" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-6"
          >
            <div className="flex items-center justify-center gap-1">
              <div className="w-2 h-2 rounded-full bg-indigo-300 animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="w-2 h-2 rounded-full bg-indigo-300 animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-2 h-2 rounded-full bg-indigo-300 animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
            <p className="text-indigo-300 text-sm mt-2">Redirecting to dashboard...</p>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4"
      style={{ background: 'linear-gradient(135deg, #f8fafc, #eef2ff, #e0e7ff)' }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center gap-2 justify-center mb-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text">InSureGig AI</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Set Up Your Profile</h1>
          <p className="text-slate-500 mt-1">Complete these steps to activate your policy</p>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-2 mb-8 px-4">
          {steps.map((s, i) => (
            <div key={i} className="flex-1 flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                i < step ? 'bg-green-500 text-white' :
                i === step ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' :
                'bg-slate-200 text-slate-500'
              }`}>
                {i < step ? <Check className="w-4 h-4" /> : i + 1}
              </div>
              {i < steps.length - 1 && (
                <div className={`flex-1 h-1 rounded-full transition-all ${
                  i < step ? 'bg-green-500' : 'bg-slate-200'
                }`} />
              )}
            </div>
          ))}
        </div>

        {/* Card */}
        <div className="glass-card p-8">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              {(() => { const Icon = steps[step].icon; return <Icon className="w-5 h-5 text-indigo-600" />; })()}
              {steps[step].title}
            </h3>
            <p className="text-slate-500 text-sm mt-1">{steps[step].desc}</p>
          </div>

          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div key="step0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Name</label>
                <input
                  id="onboard-name"
                  type="text"
                  className="input-field"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                />
              </motion.div>
            )}

            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Your City</label>
                <div className="grid grid-cols-2 gap-3">
                  {Object.keys(CITIES).map(city => (
                    <button
                      key={city}
                      onClick={() => update('city', city)}
                      className={`p-4 rounded-xl border-2 text-left transition-all ${
                        form.city === city
                          ? 'border-indigo-500 bg-indigo-50 shadow-md'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <div className="font-semibold text-slate-900">{city}</div>
                      <div className="text-xs mt-1 flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full" style={{ background: CITIES[city].color }} />
                        <span className="text-slate-500">{CITIES[city].risk} Risk — ₹{CITIES[city].premium}/wk</span>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Delivery Platform</label>
                  <div className="grid grid-cols-2 gap-3">
                    {PLATFORMS.map(p => (
                      <button
                        key={p}
                        onClick={() => update('platform', p)}
                        className={`p-3 rounded-xl border-2 font-medium transition-all ${
                          form.platform === p
                            ? 'border-indigo-500 bg-indigo-50'
                            : 'border-slate-200 hover:border-slate-300 bg-white'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Delivery Type</label>
                  <div className="grid grid-cols-3 gap-3">
                    {DELIVERY_TYPES.map(dt => (
                      <button
                        key={dt}
                        onClick={() => update('deliveryType', dt)}
                        className={`p-3 rounded-xl border-2 text-sm font-medium transition-all flex flex-col items-center gap-1.5 ${
                          form.deliveryType === dt
                            ? 'border-indigo-500 bg-indigo-50'
                            : 'border-slate-200 hover:border-slate-300 bg-white'
                        }`}
                      >
                        <Package className="w-5 h-5" />
                        {dt}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Nav buttons */}
          <div className="flex items-center justify-between mt-8">
            <button
              onClick={() => setStep(Math.max(0, step - 1))}
              disabled={step === 0}
              className={`flex items-center gap-1 px-4 py-2.5 rounded-xl font-medium transition-all ${
                step === 0 ? 'opacity-0 pointer-events-none' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <ChevronLeft className="w-4 h-4" /> Back
            </button>

            {step < 2 ? (
              <button
                id="onboard-next-btn"
                onClick={() => setStep(step + 1)}
                disabled={!canProceed()}
                className={`btn-primary flex items-center gap-1 ${!canProceed() ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                id="onboard-finish-btn"
                onClick={handleFinish}
                disabled={!canProceed()}
                className={`btn-primary flex items-center gap-1 ${!canProceed() ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                Activate Policy <Check className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
