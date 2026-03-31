const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const CHART_H = 120;

function generateWeeklyData(meals, calorieTarget) {
  const today = new Date();
  const week = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (6 - i));
    const key = d.toDateString();
    const total = meals
      .filter((m) => new Date(m.createdAt).toDateString() === key)
      .reduce((sum, m) => sum + (m.calories || 0), 0);
    return { day: DAYS[d.getDay() === 0 ? 6 : d.getDay() - 1], calories: total, isToday: i === 6 };
  });
  return week;
}

export default function WeeklyChart({ meals, calorieTarget }) {
  const data = generateWeeklyData(meals, calorieTarget);
  const maxVal = Math.max(calorieTarget * 1.2, ...data.map((d) => d.calories), 1);

  return (
    <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-xl font-semibold text-white">Weekly Overview</p>
          <p className="text-sm text-slate-400">Calorie intake vs daily target</p>
        </div>
        <div className="flex items-center gap-4 text-xs text-slate-400">
          <span className="flex items-center gap-1.5"><span className="inline-block h-2 w-4 rounded-full bg-emerald-400" /> On target</span>
          <span className="flex items-center gap-1.5"><span className="inline-block h-2 w-4 rounded-full bg-rose-400" /> Over target</span>
          <span className="flex items-center gap-1.5"><span className="inline-block h-2 w-4 rounded-full bg-white/20" /> No data</span>
        </div>
      </div>
      <div className="flex items-end gap-3">
        {data.map((item, i) => {
          const barH = item.calories > 0 ? Math.round((item.calories / maxVal) * CHART_H) : 0;
          const targetH = Math.round((calorieTarget / maxVal) * CHART_H);
          const isOver = item.calories > calorieTarget && item.calories > 0;
          const isEmpty = item.calories === 0;
          return (
            <div key={i} className="group relative flex flex-1 flex-col items-center gap-2">
              {!isEmpty && (
                <div className="pointer-events-none absolute bottom-full mb-2 hidden rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-xs text-white shadow-lg group-hover:block whitespace-nowrap z-10">
                  {item.calories} kcal
                </div>
              )}
              <div className="relative flex w-full justify-center" style={{ height: CHART_H }}>
                <div className="absolute left-0 right-0 border-t border-dashed border-emerald-300/30" style={{ bottom: targetH }} />
                <div
                  className={`absolute bottom-0 w-full max-w-[36px] rounded-t-xl transition-all duration-700 ${
                    isEmpty ? 'bg-white/10' : isOver ? 'bg-rose-400/70' : 'bg-emerald-400/70'
                  } ${item.isToday ? 'ring-2 ring-emerald-300/50 ring-offset-1 ring-offset-transparent' : ''}`}
                  style={{ height: isEmpty ? 8 : barH }}
                />
              </div>
              <span className={`text-xs ${item.isToday ? 'font-bold text-emerald-300' : 'text-slate-500'}`}>{item.day}</span>
            </div>
          );
        })}
      </div>
      <div className="mt-4 flex justify-between text-xs text-slate-500">
        <span>Target: {calorieTarget} kcal/day</span>
        <span>Weekly avg: {Math.round(data.filter((d) => d.calories > 0).reduce((s, d) => s + d.calories, 0) / Math.max(1, data.filter((d) => d.calories > 0).length))} kcal</span>
      </div>
    </div>
  );
}
