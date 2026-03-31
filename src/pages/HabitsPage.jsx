import { Award, CheckCircle2, Flame, Target, Trophy, Zap } from 'lucide-react';
import { useState } from 'react';
import { useAppContext } from '../store/AppContext';

const ACHIEVEMENTS = [
  { icon: '🔥', label: '7-day logging streak', earned: true, color: 'border-orange-400/30 bg-orange-400/10' },
  { icon: '💪', label: 'Protein target hit 5 days straight', earned: true, color: 'border-emerald-400/30 bg-emerald-400/10' },
  { icon: '🥗', label: 'Healthy lunch champion', earned: true, color: 'border-cyan-400/30 bg-cyan-400/10' },
  { icon: '🍫', label: 'Low-sugar consistency badge', earned: false, color: 'border-white/10 bg-white/5' },
  { icon: '🏆', label: 'First 1,000 kcal tracked', earned: true, color: 'border-amber-400/30 bg-amber-400/10' },
  { icon: '⚡', label: 'Speed logger (under 30s)', earned: false, color: 'border-white/10 bg-white/5' },
];

const WEEKLY_GOALS = [
  { label: 'Meal logging', value: 85, color: 'from-emerald-400 to-cyan-400' },
  { label: 'Calorie target', value: 72, color: 'from-violet-400 to-purple-400' },
  { label: 'Protein target', value: 68, color: 'from-amber-400 to-orange-400' },
  { label: 'Hydration checks', value: 55, color: 'from-blue-400 to-cyan-400' },
];

const STREAK_DAYS = Array.from({ length: 30 }, (_, i) => ({ day: i + 1, active: i % 7 !== 2 && i < 26, isToday: i === 25 }));

export default function HabitsPage() {
  const { meals } = useAppContext();
  const [activeTab, setActiveTab] = useState('streak');
  const earnedCount = ACHIEVEMENTS.filter((a) => a.earned).length;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.28em] text-emerald-300">Habits</p>
        <h2 className="mt-3 text-3xl font-semibold text-white">Consistency and progress</h2>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { icon: Flame, label: 'Day Streak', value: '12', color: 'text-orange-300 bg-orange-400/10' },
          { icon: Trophy, label: 'Badges', value: `${earnedCount}/${ACHIEVEMENTS.length}`, color: 'text-amber-300 bg-amber-400/10' },
          { icon: CheckCircle2, label: 'Meals Logged', value: String(meals.length), color: 'text-emerald-300 bg-emerald-400/10' },
          { icon: Zap, label: 'Weekly Score', value: '78%', color: 'text-cyan-300 bg-cyan-400/10' },
        ].map(({ icon: Icon, label, value, color }) => (
          <div key={label} className="rounded-[24px] border border-white/10 bg-white/5 p-5 text-center">
            <div className={`mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl ${color}`}><Icon className="h-6 w-6" /></div>
            <p className="text-2xl font-bold text-white">{value}</p>
            <p className="mt-1 text-xs text-slate-400">{label}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-2 rounded-2xl border border-white/10 bg-black/20 p-1">
        {['streak', 'goals', 'achievements'].map((tab) => (
          <button key={tab} type="button" onClick={() => setActiveTab(tab)}
            className={`flex-1 rounded-xl py-2.5 text-sm font-semibold capitalize transition ${activeTab === tab ? 'bg-emerald-400/20 text-white' : 'text-slate-400 hover:text-white'}`}>
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'streak' && (
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-xl font-semibold text-white">Monthly streak calendar</p>
              <p className="text-sm text-slate-400">Green = logged day · Today highlighted</p>
            </div>
            <Flame className="h-6 w-6 text-orange-300" />
          </div>
          <div className="grid grid-cols-5 gap-2 sm:grid-cols-7 md:grid-cols-10">
            {STREAK_DAYS.map((item) => (
              <div key={item.day}
                className={`flex aspect-square items-center justify-center rounded-xl text-sm font-semibold transition ${
                  item.isToday ? 'ring-2 ring-emerald-300 ring-offset-1 ring-offset-transparent bg-gradient-to-br from-emerald-300 to-cyan-300 text-slate-950'
                  : item.active ? 'bg-emerald-300/25 text-emerald-200'
                  : 'border border-white/10 bg-black/10 text-slate-600'}`}>
                {item.day}
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'goals' && (
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
          <div className="mb-6 flex items-center gap-3"><Target className="h-6 w-6 text-cyan-300" /><p className="text-xl font-semibold text-white">Weekly goals progress</p></div>
          <div className="space-y-6">
            {WEEKLY_GOALS.map(({ label, value, color }) => (
              <div key={label}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-medium text-white">{label}</span>
                  <span className={`rounded-full px-3 py-0.5 text-sm font-bold ${value >= 70 ? 'bg-emerald-300/10 text-emerald-300' : 'bg-amber-300/10 text-amber-300'}`}>{value}%</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-white/10">
                  <div className={`h-full rounded-full bg-gradient-to-r ${color} transition-all duration-700`} style={{ width: `${value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'achievements' && (
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
          <div className="mb-6 flex items-center gap-3"><Award className="h-6 w-6 text-emerald-300" /><p className="text-xl font-semibold text-white">Badges earned</p></div>
          <div className="grid gap-3 sm:grid-cols-2">
            {ACHIEVEMENTS.map(({ icon, label, earned, color }) => (
              <div key={label} className={`flex items-center gap-4 rounded-[22px] border px-5 py-4 transition ${color} ${earned ? '' : 'opacity-50'}`}>
                <span className="text-2xl">{icon}</span>
                <div className="flex-1">
                  <p className={`font-semibold ${earned ? 'text-white' : 'text-slate-500'}`}>{label}</p>
                  <p className="text-xs text-slate-400">{earned ? 'Earned ✓' : 'Not yet unlocked'}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
