import { Camera, Image as ImageIcon, LoaderCircle, Mic, Plus, Sparkles, X } from 'lucide-react';
import { useRef, useState } from 'react';
import { analyzeMeal, analyzeMealFromImage } from '../services/claude';
import { useAppContext } from '../store/AppContext';

const QUICK_TEMPLATES = [
  'Breakfast avocado toast with 2 poached eggs',
  'Lunch grilled chicken salad with quinoa',
  'Dinner salmon with sweet potato and broccoli',
  'Protein shake with banana and oats',
];

export default function LogPage() {
  const { addMeal, profile } = useAppContext();
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [imagePreview, setImagePreview] = useState(null);
  const [imageBase64, setImageBase64] = useState(null);
  const [mode, setMode] = useState('text');
  const [listening, setListening] = useState(false);
  const [added, setAdded] = useState(false);
  const fileInputRef = useRef(null);

  async function handleAnalyze() {
    if (mode === 'image' && !imageBase64) return;
    if (mode === 'text' && !input.trim()) return;
    setLoading(true); setError(''); setResult(null);
    try {
      const analysis = mode === 'image' && imageBase64
        ? await analyzeMealFromImage(imageBase64, profile)
        : await analyzeMeal(input, profile);
      setResult(analysis);
    } catch { setError('Nutrition analysis is unavailable right now. Please try again.'); }
    finally { setLoading(false); }
  }

  function handleAddMeal() {
    if (!result) return;
    addMeal(result);
    setInput(''); setResult(null); setImagePreview(null); setImageBase64(null);
    setAdded(true);
    setTimeout(() => setAdded(false), 3000);
  }

  function handleVoiceCapture() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { setError('Voice input is not supported in this browser.'); return; }
    const r = new SR(); r.lang = 'en-US'; r.interimResults = false;
    setListening(true);
    r.onresult = (e) => { const t = e.results?.[0]?.[0]?.transcript; if (t) setInput(t); setListening(false); };
    r.onerror = () => { setError('Voice capture failed.'); setListening(false); };
    r.onend = () => setListening(false);
    r.start();
  }

  function handleImageUpload(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => { setImagePreview(e.target.result); setImageBase64(e.target.result.split(',')[1]); };
    reader.readAsDataURL(file);
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_0.95fr]">
      <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
        <p className="text-sm uppercase tracking-[0.28em] text-emerald-300">Meal Logger</p>
        <h2 className="mt-3 text-3xl font-semibold text-white">Log your meal</h2>
        <p className="mt-2 text-slate-400">Describe a meal, use voice, or snap a photo — AI handles the rest.</p>

        <div className="mt-6 flex gap-2 rounded-2xl border border-white/10 bg-black/20 p-1">
          <button type="button" onClick={() => setMode('text')}
            className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition ${mode === 'text' ? 'bg-emerald-400/20 text-white' : 'text-slate-400 hover:text-white'}`}>
            <Plus className="h-4 w-4" /> Text / Voice
          </button>
          <button type="button" onClick={() => setMode('image')}
            className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition ${mode === 'image' ? 'bg-emerald-400/20 text-white' : 'text-slate-400 hover:text-white'}`}>
            <Camera className="h-4 w-4" /> Snap a Photo
          </button>
        </div>

        {mode === 'text' ? (
          <div className="mt-6 space-y-4">
            <textarea value={input} onChange={(e) => setInput(e.target.value)} rows={5}
              className="w-full rounded-[24px] border border-white/10 bg-black/10 px-5 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-emerald-300/40"
              placeholder="e.g. Lunch: grilled salmon, brown rice, roasted broccoli, and a yogurt parfait" />
            <div className="flex flex-wrap gap-2">
              {QUICK_TEMPLATES.map((t) => (
                <button key={t} type="button" onClick={() => setInput(t)}
                  className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-400 transition hover:border-emerald-300/30 hover:text-slate-200">
                  {t.slice(0, 28)}…
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={handleAnalyze} disabled={loading || !input.trim()}
                className="inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-300/10 px-6 py-3 font-semibold text-white shadow-glow transition disabled:opacity-50">
                {loading ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                Analyze meal
              </button>
              <button type="button" onClick={handleVoiceCapture} disabled={listening}
                className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-medium transition ${listening ? 'border-emerald-300/40 bg-emerald-300/10 text-white animate-pulse' : 'border-white/10 text-slate-300'}`}>
                <Mic className="h-4 w-4" />{listening ? 'Listening…' : 'Voice input'}
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files[0] && handleImageUpload(e.target.files[0])} />
            {imagePreview ? (
              <div className="relative overflow-hidden rounded-[24px] border border-white/10">
                <img src={imagePreview} alt="Meal preview" className="h-64 w-full object-cover" />
                <button type="button" onClick={() => { setImagePreview(null); setImageBase64(null); }}
                  className="absolute right-3 top-3 rounded-full bg-black/60 p-1.5 text-white backdrop-blur-sm">
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <button type="button" onClick={() => fileInputRef.current?.click()}
                className="flex h-48 w-full flex-col items-center justify-center gap-4 rounded-[24px] border border-dashed border-white/20 bg-black/10 transition hover:border-emerald-300/40 hover:bg-emerald-300/5">
                <ImageIcon className="h-10 w-10 text-emerald-300/50" />
                <p className="text-sm text-slate-400">Click to upload a photo of your meal</p>
                <p className="text-xs text-slate-500">JPG, PNG, or WEBP — AI will identify ingredients</p>
              </button>
            )}
            <button type="button" onClick={handleAnalyze} disabled={loading || !imageBase64}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-300/10 px-6 py-3 font-semibold text-white shadow-glow transition disabled:opacity-50">
              {loading ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              Analyze photo with AI
            </button>
          </div>
        )}

        {error && <p className="mt-4 text-sm text-rose-300">{error}</p>}
        {added && (
          <div className="mt-4 rounded-2xl border border-emerald-300/30 bg-emerald-300/10 px-4 py-3 text-sm text-emerald-200">
            ✓ Meal added to your daily log successfully!
          </div>
        )}
      </div>

      <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
        <p className="text-xl font-semibold text-white">Nutrition breakdown</p>
        {loading ? (
          <div className="mt-8 space-y-4 rounded-[24px] border border-white/10 bg-black/10 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <LoaderCircle className="h-5 w-5 animate-spin text-emerald-300" />
              <span>AI is analyzing your meal…</span>
            </div>
            {['Identifying ingredients', 'Estimating macros', 'Generating insight'].map((step) => (
              <div key={step} className="flex items-center gap-2 text-sm text-slate-500">
                <div className="h-1.5 w-1.5 rounded-full bg-emerald-300/40" />{step}
              </div>
            ))}
          </div>
        ) : result ? (
          <div className="mt-6 space-y-5">
            <div className="rounded-[24px] border border-emerald-300/20 bg-gradient-to-br from-emerald-300/10 to-cyan-300/10 p-5">
              <p className="text-sm uppercase tracking-[0.28em] text-emerald-200">{result.mealType}</p>
              <h3 className="mt-2 text-2xl font-semibold text-white">{result.name}</h3>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[['Calories', `${result.calories} kcal`, 'from-violet-400 to-purple-500'],
                ['Protein', `${result.protein} g`, 'from-emerald-400 to-cyan-500'],
                ['Carbs', `${result.carbs} g`, 'from-amber-400 to-orange-500'],
                ['Fat', `${result.fat} g`, 'from-rose-400 to-pink-500']].map(([label, value, gradient]) => (
                <div key={label} className="rounded-[22px] border border-white/10 bg-black/10 p-4">
                  <div className={`mb-2 h-1 w-8 rounded-full bg-gradient-to-r ${gradient}`} />
                  <p className="text-sm text-slate-400">{label}</p>
                  <p className="mt-1.5 text-2xl font-bold text-white">{value}</p>
                </div>
              ))}
            </div>
            <div className="rounded-[24px] border border-white/10 bg-black/10 p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-cyan-200">AI Insight</p>
              <p className="mt-3 text-slate-300">{result.insight}</p>
            </div>
            {result.healthWarning && (
              <div className="rounded-[24px] border border-amber-400/30 bg-amber-400/10 p-4">
                <p className="text-sm font-semibold text-amber-300">⚠ Health Note</p>
                <p className="mt-1 text-sm text-amber-200/80">{result.healthWarning}</p>
              </div>
            )}
            <button type="button" onClick={handleAddMeal}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-300/10 px-6 py-3 font-semibold text-white shadow-glow transition hover:bg-emerald-300/20">
              <Plus className="h-4 w-4" />Add to daily log
            </button>
          </div>
        ) : (
          <div className="mt-8 rounded-[24px] border border-dashed border-white/10 bg-black/10 p-8 text-center text-slate-400">
            <Sparkles className="mx-auto mb-4 h-8 w-8 text-emerald-300/30" />
            <p>Log a meal to generate your personalized nutrition card.</p>
            <p className="mt-2 text-sm text-slate-500">Supports text description, voice, and food photos.</p>
          </div>
        )}
      </div>
    </div>
  );
}
