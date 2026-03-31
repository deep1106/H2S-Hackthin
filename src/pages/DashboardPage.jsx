import { Activity, Flame, Plus, Sparkles, TrendingUp, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import NutritionRing from '../components/NutritionRing';
import WeeklyChart from '../components/WeeklyChart';
import { MACRO_GOALS } from '../lib/constants';
import { useAppContext } from '../store/AppContext';

const MACRO_INFO = [
  { key: 'protein', label: 'Protein', color: 'bg-emerald-400', unit: 'g' },
  { key: 'carbs', label: 'Carbs', color: 'bg-amber-400', unit: 'g' },
  { key: 'fat', label: 'Fat', color: 'bg-rose-400', unit: 'g' },
];

export default function DashboardPage() {
  const { dailyTotals, healthScore, meals, profile } = useAppContext();

  const scoreColor = healthScore >= 80 ? 'text-emerald-300' : healthScore >= 60 ? 'text-amber-300' : 'text-rose-300';
  const scoreBg = healthScore >= 80
    ? 'from-emerald-300/10 to-cyan-300/10 border-emerald-300/20'
    : healthScore >= 60 ? 'from-amber-300/10 to-orange-300/10 border-amber-300/20'
    : 'from-rose-300/10 to-pink-300/10 border-rose-300/20';
  const caloriesPct = Math.min(100, Math.round((dailyTotals.calories / (profile.calorieTarget || 2000)) * 100));

  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
        <div className="space-y-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-emerald-300">Dashboard</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">Today's nutrition snapshot</h2>
          </div>
          <NutritionRing totals={dailyTotals} target={{ ...MACRO_GOALS, calories: profile.calorieTarget }} />
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-slate-400">Macro Breakdown</p>
            <div className="space-y-4">
              {MACRO_INFO.map(({ key, label, color, unit }) => {
                const goal = MACRO_GOALS[key];
                const val = dailyTotals[key] || 0;
                const pct = Math.min(100, Math.round((val / goal) * 100));
                return (
                  <div key={key}>
                    <div className="mb-1.5 flex justify-between text-sm">
                      <span className="text-slate-300">{label}</span>
                      <span className="tabular-nums text-slate-400">{val}{unit} / {goal}{unit}</span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
                      <div className={`h-full rounded-full ${color} transition-all duration-700`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
          <div className={`rounded-[28px] border bg-gradient-to-br ${scoreBg} p-6`}>
            <div className="flex items-center justify-between">
              <p className="text-sm uppercase tracking-[0.28em] text-emerald-200">AI Health Score</p>
              <Sparkles className="h-5 w-5 text-emerald-200" />
            </div>
            <p className={`mt-5 font-display text-7xl font-bold ${scoreColor}`}>{healthScore}</p>
            <div className="mt-3 h-1.5 rounded-full bg-white/10">
              <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-1000" style={{ width: `${healthScore}%` }} />
            </div>
            <p className="mt-3 text-sm text-slate-300">
              {healthScore >= 80 ? 'Excellent balance today. Keep it up!' : healthScore >= 60 ? 'Good progress. Add protein or greens to push higher.' : 'Log more whole-food meals to improve your score.'}
            </p>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-400/10 text-violet-300">
                <Zap className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-slate-400">Calories today</p>
                <p className="text-2xl font-bold text-white tabular-nums">
                  {dailyTotals.calories} <span className="text-base font-normal text-slate-400">/ {profile.calorieTarget}</span>
                </p>
              </div>
            </div>
            <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-gradient-to-r from-violet-400 to-purple-400 transition-all duration-700" style={{ width: `${caloriesPct}%` }} />
            </div>
            <p className="mt-3 text-sm text-slate-400">{caloriesPct}% of daily target reached</p>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 sm:col-span-2 xl:col-span-1">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-400/10 text-orange-300">
                <Flame className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-slate-400">Current streak</p>
                <p className="text-2xl font-bold text-white">12 days</p>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-black/10 p-3">
              <TrendingUp className="h-5 w-5 shrink-0 text-cyan-300" />
              <p className="text-sm text-slate-300">Consistency is 18% higher than last week.</p>
            </div>
          </div>
        </div>
      </div>

      <WeeklyChart meals={meals} calorieTarget={profile.calorieTarget} />

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xl font-semibold text-white">Recent meals</p>
              <p className="text-sm text-slate-400">Your latest AI-analyzed food logs</p>
            </div>
            <Link to="/app/log" className="inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-300/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-300/20">
              <Plus className="h-4 w-4" /> Quick Log
            </Link>
          </div>
          <div className="mt-6 space-y-3">
            {meals.length === 0 ? (
              <div className="rounded-[22px] border border-dashed border-white/10 p-6 text-center text-sm text-slate-400">No meals logged yet. Start by logging your first meal!</div>
            ) : (
              meals.slice(0, 5).map((meal) => (
                <div key={meal.id} className="flex flex-col gap-3 rounded-[22px] border border-white/10 bg-black/10 p-4 transition hover:bg-black/20 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-semibold text-white">{meal.name}</p>
                    <p className="text-sm text-slate-400">{meal.mealType}</p>
                  </div>
                  <div className="flex gap-4 text-sm text-slate-300">
                    <span className="font-semibold text-white tabular-nums">{meal.calories} kcal</span>
                    <span className="text-emerald-300">P {meal.protein}g</span>
                    <span className="text-amber-300">C {meal.carbs}g</span>
                    <span className="text-rose-300">F {meal.fat}g</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
          <div className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-cyan-300" />
            <p className="text-xl font-semibold text-white">AI Focus</p>
          </div>
          <div className="mt-5 space-y-4">
            <div className="rounded-[22px] border border-emerald-300/20 bg-emerald-300/10 p-4">
              <p className="font-semibold text-white">Macro balance</p>
              <p className="mt-2 text-sm text-slate-300">
                {dailyTotals.protein > 50 ? 'Strong protein intake. Add fiber-rich vegetables to optimize digestion.' : 'Protein intake is low. Aim for lean meats, eggs, or legumes at your next meal.'}
              </p>
            </div>
            <div className="rounded-[22px] border border-cyan-300/20 bg-cyan-300/10 p-4">
              <p className="font-semibold text-white">Goal match</p>
              <p className="mt-2 text-sm text-slate-300">
                Your current meal pattern aligns {healthScore >= 70 ? 'well' : 'partially'} with the <span className="font-semibold text-white">{profile.goal.replace(/-/g, ' ')}</span> plan.
              </p>
            </div>
            <Link to="/app/suggestions" className="mt-2 flex items-center gap-2 rounded-[22px] border border-white/10 bg-white/5 p-4 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-white">
              <Sparkles className="h-4 w-4 text-emerald-300" />
              View AI Meal Suggestions →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
