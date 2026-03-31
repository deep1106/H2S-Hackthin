import { Clock, LoaderCircle, Sparkles, Star, TrendingUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import { generateSuggestions } from '../services/claude';
import { useAppContext } from '../store/AppContext';

const FILTERS = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Snack'];

function matchToColor(match) {
  if (match >= 90) return 'text-emerald-300';
  if (match >= 80) return 'text-amber-300';
  return 'text-rose-300';
}

export default function SuggestionsPage() {
  const { meals, profile } = useAppContext();
  const [activeFilter, setActiveFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;
    async function loadSuggestions() {
      setLoading(true); setError('');
      try { const next = await generateSuggestions(profile, meals, activeFilter); if (!ignore) setItems(next); }
      catch { if (!ignore) setError('Unable to generate suggestions right now. Please try again.'); }
      finally { if (!ignore) setLoading(false); }
    }
    loadSuggestions();
    return () => { ignore = true; };
  }, [activeFilter, meals, profile]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-emerald-300">AI Suggestions</p>
          <h2 className="mt-3 text-3xl font-semibold text-white">Personalized meal ideas</h2>
          <p className="mt-2 text-slate-400">Curated by Claude for your <span className="font-semibold text-white">{profile.goal.replace(/-/g, ' ')}</span> goal.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((filter) => (
            <button key={filter} type="button" onClick={() => setActiveFilter(filter)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                activeFilter === filter ? 'border border-emerald-300/40 bg-emerald-300/15 text-white shadow-glow' : 'border border-white/10 bg-white/5 text-slate-400 hover:text-slate-200'
              }`}>{filter}</button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-10 text-center">
          <LoaderCircle className="mx-auto mb-4 h-8 w-8 animate-spin text-emerald-300" />
          <p className="font-semibold text-white">Building personalized suggestions…</p>
          <p className="mt-2 text-sm text-slate-400">Claude is analyzing your meal history and goals.</p>
          <div className="mx-auto mt-4 max-w-xs space-y-2">
            {['Reviewing your logged meals', 'Matching your dietary profile', 'Ranking by nutrition fit'].map((step) => (
              <div key={step} className="flex items-center gap-2 text-sm text-slate-500">
                <div className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-300/40" />{step}
              </div>
            ))}
          </div>
        </div>
      ) : error ? (
        <div className="rounded-[28px] border border-rose-400/20 bg-rose-500/10 p-6 text-rose-200">{error}</div>
      ) : items.length === 0 ? (
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-10 text-center text-slate-400">
          <Sparkles className="mx-auto mb-4 h-8 w-8 text-emerald-300/30" />
          No suggestions for this filter. Try "All" to see all meal ideas.
        </div>
      ) : (
        <div className="grid gap-6 xl:grid-cols-2">
          {items.map((item, idx) => (
            <div key={`${item.title}-${idx}`} className="group flex flex-col rounded-[28px] border border-white/10 bg-white/5 p-6 transition hover:border-white/20 hover:bg-white/8">
              <div className="flex items-start justify-between gap-3">
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.22em] text-slate-400">{item.mealType}</span>
                <div className="flex items-center gap-1">
                  <Star className={`h-4 w-4 ${matchToColor(item.match)}`} />
                  <span className={`text-sm font-bold ${matchToColor(item.match)}`}>{item.match}% match</span>
                </div>
              </div>
              <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-2 flex-1 text-sm text-slate-400">{item.description}</p>
              {(item.calories || item.protein) && (
                <div className="mt-4 flex gap-3">
                  {item.calories && (
                    <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-black/10 px-3 py-1.5 text-xs">
                      <TrendingUp className="h-3 w-3 text-violet-300" /><span className="text-slate-300">{item.calories} kcal</span>
                    </div>
                  )}
                  {item.protein && (
                    <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-black/10 px-3 py-1.5 text-xs">
                      <span className="font-bold text-emerald-300">P</span><span className="text-slate-300">{item.protein}g protein</span>
                    </div>
                  )}
                </div>
              )}
              <div className="mt-5 rounded-[20px] border border-white/10 bg-black/10 p-3">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-cyan-300" />
                  <p className="text-sm text-slate-300">
                    Tuned for <span className="font-semibold text-white">{profile.goal.replace(/-/g, ' ')}</span>{' '}
                    with <span className="font-semibold text-white">{profile.dietaryRestrictions.replace(/-/g, ' ')}</span> constraints.
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
