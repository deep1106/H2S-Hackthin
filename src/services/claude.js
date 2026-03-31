import { getMealTypeFromText } from '../lib/nutrition';

function wait(ms) {
  return new Promise((resolve) => { window.setTimeout(resolve, ms); });
}

function mockAnalyzeMeal(input, profile) {
  const seed = input.length + (profile?.age || 25);
  const calories = 280 + (seed % 360);
  const protein = 12 + (seed % 34);
  const carbs = 20 + (seed % 52);
  const fat = 8 + (seed % 22);
  const fiber = 2 + (seed % 8);
  const insights = {
    'build-muscle': `Strong protein source — ${protein}g supports muscle synthesis. Add complex carbs for sustained energy during workouts.`,
    'lose-weight': `Moderate calorie load at ${calories} kcal. High-satiety macro ratio. Pair with water and a fiber-rich side to reduce hunger.`,
    'eat-clean': `Clean macro balance. Whole-food meal with good micronutrient coverage. Consider adding leafy greens for B-vitamins.`,
    maintain: `Balanced macro estimate. Steady energy release with adequate protein. Pair with a whole-food side for optimal satiety.`,
  };
  const healthWarnings = [
    protein < 15 && 'Low protein for your goal. Consider adding a protein source.',
    carbs > 60 && profile?.goal === 'lose-weight' && 'High carb content may slow fat loss. Opt for lower-GI alternatives.',
    fat > 25 && 'Elevated fat content. Choose healthy fats like avocado or olive oil where possible.',
  ].filter(Boolean);
  return {
    id: crypto.randomUUID(),
    name: input,
    mealType: getMealTypeFromText(input),
    calories, protein, carbs, fat, fiber,
    insight: insights[profile?.goal] || insights.maintain,
    healthWarning: healthWarnings[0] || null,
    createdAt: new Date().toISOString(),
  };
}

function mockSuggestions(profile, filters) {
  const bank = [
    { title: 'Mediterranean Power Bowl', mealType: 'Lunch', description: 'Chickpeas, roasted vegetables, quinoa, cucumber yogurt, and fresh herbs. High fiber, high protein.', match: 94, calories: 520, protein: 28 },
    { title: 'Protein Overnight Oats', mealType: 'Breakfast', description: 'Greek yogurt, rolled oats, chia seeds, blueberries, and almond butter. Slow-release energy.', match: 90, calories: 380, protein: 22 },
    { title: 'Sesame Tofu Rice Plate', mealType: 'Dinner', description: 'Pan-seared tofu, edamame, jasmine rice, crunchy greens, and ginger dressing. Anti-inflammatory.', match: 87, calories: 470, protein: 24 },
    { title: 'Smart Snack Box', mealType: 'Snack', description: 'Apple slices, hummus, mixed nuts, and 2 squares of dark chocolate. Balanced micronutrients.', match: 82, calories: 210, protein: 7 },
    { title: 'Egg White Veggie Scramble', mealType: 'Breakfast', description: 'Egg whites, spinach, tomatoes, low-fat cheese. Very lean, high protein start to the day.', match: 88, calories: 310, protein: 30 },
    { title: 'Lemon Herb Salmon', mealType: 'Dinner', description: 'Baked salmon fillet with sweet potato mash and steamed broccoli. Omega-3 rich.', match: 91, calories: 540, protein: 38 },
  ];
  return bank
    .filter((item) => filters === 'All' || item.mealType === filters)
    .map((item) => ({ ...item, match: profile?.goal === 'build-muscle' ? Math.min(99, item.match + 4) : profile?.goal === 'lose-weight' ? Math.min(99, item.match + 2) : item.match }));
}

export async function analyzeMeal(input, profile) {
  await wait(900);
  if (!import.meta.env.VITE_CLAUDE_API_KEY) return mockAnalyzeMeal(input, profile);
  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-api-key': import.meta.env.VITE_CLAUDE_API_KEY, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({
        model: import.meta.env.VITE_CLAUDE_MODEL || 'claude-3-5-sonnet-latest',
        max_tokens: 400,
        messages: [{ role: 'user', content: `Estimate nutrition for: "${input}". User: goal=${profile?.goal||'maintain'}, restriction=${profile?.dietaryRestrictions||'none'}, age=${profile?.age||28}. Return ONLY JSON: {calories,protein,carbs,fat,fiber,insight,healthWarning}.` }],
      }),
    });
    if (!response.ok) throw new Error();
    const data = await response.json();
    const text = data?.content?.[0]?.text || '{}';
    const parsed = JSON.parse((text.match(/\{[\s\S]*\}/) || ['{}'])[0]);
    return { id: crypto.randomUUID(), name: input, mealType: getMealTypeFromText(input), calories: parsed.calories??420, protein: parsed.protein??22, carbs: parsed.carbs??35, fat: parsed.fat??14, fiber: parsed.fiber??4, insight: parsed.insight??'Nutrition estimate returned.', healthWarning: parsed.healthWarning??null, createdAt: new Date().toISOString() };
  } catch { return mockAnalyzeMeal(input, profile); }
}

export async function analyzeMealFromImage(imageBase64, profile) {
  await wait(1200);
  if (!import.meta.env.VITE_CLAUDE_API_KEY) return mockAnalyzeMeal('Grilled chicken with mixed greens and quinoa', profile);
  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-api-key': import.meta.env.VITE_CLAUDE_API_KEY, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({
        model: import.meta.env.VITE_CLAUDE_MODEL || 'claude-3-5-sonnet-latest',
        max_tokens: 500,
        messages: [{ role: 'user', content: [
          { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: imageBase64 } },
          { type: 'text', text: `Identify food in this image. User: goal=${profile?.goal||'maintain'}, restriction=${profile?.dietaryRestrictions||'none'}. Return ONLY JSON: {name,mealType,calories,protein,carbs,fat,fiber,insight,healthWarning}.` },
        ]}],
      }),
    });
    if (!response.ok) throw new Error();
    const data = await response.json();
    const text = data?.content?.[0]?.text || '{}';
    const parsed = JSON.parse((text.match(/\{[\s\S]*\}/) || ['{}'])[0]);
    return { id: crypto.randomUUID(), name: parsed.name??'Meal from photo', mealType: parsed.mealType??'Lunch', calories: parsed.calories??420, protein: parsed.protein??22, carbs: parsed.carbs??35, fat: parsed.fat??14, fiber: parsed.fiber??4, insight: parsed.insight??'Nutrition estimate from image.', healthWarning: parsed.healthWarning??null, createdAt: new Date().toISOString() };
  } catch { return mockAnalyzeMeal('Grilled chicken with mixed greens', profile); }
}

export async function generateSuggestions(profile, meals, filters) {
  await wait(800);
  if (!import.meta.env.VITE_CLAUDE_API_KEY) return mockSuggestions(profile, filters);
  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-api-key': import.meta.env.VITE_CLAUDE_API_KEY, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({
        model: import.meta.env.VITE_CLAUDE_MODEL || 'claude-3-5-sonnet-latest',
        max_tokens: 700,
        messages: [{ role: 'user', content: `Generate 4 meal suggestions as JSON array. User: goal=${profile?.goal||'maintain'}, restriction=${profile?.dietaryRestrictions||'none'}, age=${profile?.age||28}. Recent meals: ${meals.slice(0,4).map(m=>m.name).join(', ')||'none'}. Filter: ${filters}. Each: {title,mealType,description,match(80-99),calories,protein}. Return ONLY the array.` }],
      }),
    });
    if (!response.ok) throw new Error();
    const data = await response.json();
    const text = data?.content?.[0]?.text || '[]';
    const parsed = JSON.parse((text.match(/\[[\s\S]*\]/) || ['[]'])[0]);
    return Array.isArray(parsed) ? parsed : mockSuggestions(profile, filters);
  } catch { return mockSuggestions(profile, filters); }
}
