import { ArrowRight, Brain, Camera, ChevronDown, Cpu, Flame, Sparkles, Zap } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../store/AppContext';

const FEATURES = [
  {
    icon: Brain,
    title: 'Claude AI Nutrition Engine',
    desc: 'Describe your meal in natural language or upload a photo — Claude estimates macros and micronutrients with clinical accuracy.',
    color: 'text-violet-300 bg-violet-400/10 border-violet-400/20',
  },
  {
    icon: Camera,
    title: 'Visual Food Recognition',
    desc: 'Point your camera at any dish. Claude Vision identifies ingredients and delivers an instant nutrition breakdown.',
    color: 'text-cyan-300 bg-cyan-400/10 border-cyan-400/20',
  },
  {
    icon: Sparkles,
    title: 'Personalized Meal Plans',
    desc: 'AI generates meal suggestions tuned to your goal, dietary restrictions, and logged history — updated daily.',
    color: 'text-emerald-300 bg-emerald-400/10 border-emerald-400/20',
  },
  {
    icon: Flame,
    title: 'Streak & Habit Tracking',
    desc: 'Gamified logging streaks, weekly consistency scores, and achievement badges keep you motivated and accountable.',
    color: 'text-orange-300 bg-orange-400/10 border-orange-400/20',
  },
];

const STATS = [
  { value: '98%', label: 'Accuracy vs lab analysis' },
  { value: '<3s', label: 'Average analysis time' },
  { value: '1200+', label: 'Food items recognized' },
  { value: '4 goals', label: 'Supported nutrition plans' },
];

const GOALS_MAP = [
  { id: 'lose-weight', emoji: '🎯', label: 'Lose Weight', desc: 'Calorie deficit + satiety optimization' },
  { id: 'build-muscle', emoji: '💪', label: 'Build Muscle', desc: 'High protein + progressive overloading' },
  { id: 'eat-clean', emoji: '🥗', label: 'Eat Clean', desc: 'Whole foods + minimal processing' },
  { id: 'maintain', emoji: '⚖️', label: 'Maintain', desc: 'Balanced macros + steady energy' },
];

export default function LandingPage() {
  const { profile, updateProfile } = useAppContext();
  const [goal, setGoal] = useState(profile.goal || 'maintain');
  const [step, setStep] = useState(1);
  const [name, setName] = useState(profile.name || '');
  const [age, setAge] = useState(profile.age || 28);
  const [restriction, setRestriction] = useState(profile.dietaryRestrictions || 'none');
  const [calorieTarget, setCalorieTarget] = useState(profile.calorieTarget || 2000);
  const navigate = useNavigate();

  function handleStart() {
    updateProfile({ name, goal, age: Number(age), dietaryRestrictions: restriction, calorieTarget: Number(calorieTarget) });
    navigate('/app/dashboard');
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#060d17]">
      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-20 text-center">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/8 blur-3xl" />
          <div className="absolute right-1/4 top-1/3 h-[400px] w-[400px] rounded-full bg-violet-500/6 blur-3xl" />
          <div className="absolute left-1/4 bottom-1/3 h-[300px] w-[300px] rounded-full bg-cyan-500/6 blur-3xl" />
        </div>
        <div className="relative z-10 max-w-4xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/5 px-5 py-2 text-sm text-emerald-200">
            <Cpu className="h-4 w-4" />
            Powered by AMD Slingshot × Claude AI
          </div>
          <h1 className="mb-6 font-display text-6xl font-bold leading-tight tracking-tight text-white sm:text-7xl">
            Your{' '}
            <span className="gradient-text">AI Nutrition</span>
            <br />
            Command Center
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-xl text-slate-400">
            Log meals with text, voice, or photo. Get instant Claude-powered macro analysis, personalized meal plans, and habit insights — all in one beautiful dashboard.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#get-started"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-8 py-4 font-bold text-slate-950 shadow-[0_0_40px_rgba(52,211,153,0.35)] transition hover:scale-105"
            >
              <Sparkles className="h-5 w-5" />
              Start Tracking Free
              <ArrowRight className="h-5 w-5" />
            </a>
            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-8 py-4 font-semibold text-white transition hover:bg-white/5"
            >
              See features
              <ChevronDown className="h-4 w-4" />
            </a>
          </div>
        </div>
        <div className="relative z-10 mt-20 grid w-full max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
          {STATS.map(({ value, label }) => (
            <div key={label} className="rounded-[24px] border border-white/10 bg-white/5 p-5 backdrop-blur-md">
              <p className="gradient-text text-3xl font-bold">{value}</p>
              <p className="mt-1 text-xs text-slate-400">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="features" className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.32em] text-emerald-300">Capabilities</p>
          <h2 className="text-4xl font-bold text-white">Everything your nutrition needs</h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-400">
            From AI photo analysis to personalized meal planning — all features are designed to require zero manual effort.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {FEATURES.map(({ icon: Icon, title, desc, color }) => (
            <div
              key={title}
              className="group rounded-[28px] border border-white/10 bg-white/5 p-8 transition hover:bg-white/8 hover:border-white/20"
            >
              <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border ${color}`}>
                <Icon className="h-7 w-7" />
              </div>
              <h3 className="mb-3 text-xl font-semibold text-white">{title}</h3>
              <p className="text-slate-400">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="get-started" className="mx-auto max-w-2xl px-6 pb-32">
        <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-md sm:p-12">
          <div className="mb-8 text-center">
            <p className="text-sm uppercase tracking-[0.32em] text-emerald-300">Personalize</p>
            <h2 className="mt-3 text-3xl font-bold text-white">Build your nutrition profile</h2>
            <p className="mt-3 text-slate-400">Takes 30 seconds. Your AI will be tuned to your exact needs.</p>
          </div>

          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">Your name</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex"
                  className="w-full rounded-2xl border border-white/10 bg-black/10 px-5 py-4 text-white outline-none placeholder:text-slate-500 focus:border-emerald-300/40"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">Age</label>
                <input
                  type="number" min={16} max={90} value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-black/10 px-5 py-4 text-white outline-none focus:border-emerald-300/40"
                />
              </div>
              <button type="button" onClick={() => setStep(2)} disabled={!name.trim()}
                className="w-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 py-4 font-bold text-slate-950 transition disabled:opacity-50 hover:scale-[1.02]">
                Continue →
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <label className="mb-3 block text-sm font-medium text-slate-300">Choose your goal</label>
                <div className="grid gap-3 sm:grid-cols-2">
                  {GOALS_MAP.map(({ id, emoji, label, desc }) => (
                    <button key={id} type="button" onClick={() => setGoal(id)}
                      className={`rounded-2xl border p-4 text-left transition ${
                        goal === id ? 'border-emerald-300/40 bg-emerald-300/10 text-white' : 'border-white/10 text-slate-400 hover:border-white/20'
                      }`}>
                      <span className="text-2xl">{emoji}</span>
                      <p className="mt-2 font-semibold text-white">{label}</p>
                      <p className="text-xs text-slate-400">{desc}</p>
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setStep(1)}
                  className="flex-1 rounded-full border border-white/10 py-4 font-semibold text-slate-300 transition hover:bg-white/5">← Back</button>
                <button type="button" onClick={() => setStep(3)}
                  className="flex-[2] rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 py-4 font-bold text-slate-950 transition hover:scale-[1.02]">Continue →</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">Daily calorie target</label>
                <div className="flex items-center gap-4">
                  <input type="range" min={1200} max={4000} step={50} value={calorieTarget}
                    onChange={(e) => setCalorieTarget(e.target.value)} className="flex-1 accent-emerald-400" />
                  <span className="w-20 text-right font-bold text-white tabular-nums">{calorieTarget} kcal</span>
                </div>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">Dietary restriction</label>
                <select value={restriction} onChange={(e) => setRestriction(e.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-black/20 px-5 py-4 text-white outline-none focus:border-emerald-300/40">
                  <option value="none">No restrictions</option>
                  <option value="vegetarian">Vegetarian</option>
                  <option value="vegan">Vegan</option>
                  <option value="gluten-free">Gluten-free</option>
                  <option value="dairy-free">Dairy-free</option>
                  <option value="keto">Keto</option>
                </select>
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setStep(2)}
                  className="flex-1 rounded-full border border-white/10 py-4 font-semibold text-slate-300 transition hover:bg-white/5">← Back</button>
                <button type="button" onClick={handleStart}
                  className="flex-[2] inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 py-4 font-bold text-slate-950 shadow-[0_0_30px_rgba(52,211,153,0.4)] transition hover:scale-[1.02]">
                  <Zap className="h-5 w-5" />
                  Launch My Dashboard
                </button>
              </div>
            </div>
          )}

          <p className="mt-6 text-center text-xs text-slate-500">
            No account required · Data stored locally · Powered by AMD × Claude AI
          </p>
        </div>
      </section>
    </div>
  );
}
