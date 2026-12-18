/* The MCP tools: each reads WHOOP live and returns plain JSON (no Markdown), so a page can use the numbers directly. */
import { whoopAll, whoopGet, HttpError } from './core.js';

const DAYS = { type: 'integer', minimum: 1, maximum: 90, default: 14, description: 'How many days to cover, counting back from today: 1 to 90, default 14.' };
const RO = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true };
export const TOOLS = [
  { name: 'get_today', title: 'WHOOP today', description: 'The latest recovery (score %, zone, HRV ms, resting heart rate, SpO2, skin temperature), last night\'s sleep (hours, stages, performance, efficiency, consistency, respiratory rate, sleep needed) and today\'s strain so far (0-21, kcal, heart rate, steps), as JSON. Use it first for "how am I today?". Read-only.', inputSchema: { type: 'object', properties: {}, additionalProperties: false }, annotations: RO },
  { name: 'get_recovery_trends', title: 'WHOOP recovery trends', description: 'Daily recovery for the last `days` days, newest first, as JSON: date (local, the day the user woke up), state (scored/pending/unscorable), recovery %, zone, HRV ms, resting heart rate, SpO2 %, skin temperature, calibrating; plus averages. Read-only.', inputSchema: { type: 'object', properties: { days: DAYS }, additionalProperties: false }, annotations: RO },
  { name: 'get_sleep_analysis', title: 'WHOOP sleep', description: 'Nightly sleep for the last `days` days, newest first, as JSON: date (the day the user woke up), bed and wake time, minutes asleep / in bed / awake / light / deep / REM, performance, efficiency and consistency %, respiratory rate, cycles, disturbances, sleep needed; naps separately; plus averages. Read-only.', inputSchema: { type: 'object', properties: { days: DAYS }, additionalProperties: false }, annotations: RO },
  { name: 'get_strain_history', title: 'WHOOP strain', description: 'Daily strain for the last `days` days including today so far, newest first, as JSON: date, in_progress, strain (0-21), kcal, average and max heart rate, steps; plus averages without the day in progress. Read-only.', inputSchema: { type: 'object', properties: { days: DAYS }, additionalProperties: false }, annotations: RO },
  { name: 'get_workouts', title: 'WHOOP workouts', description: 'Workouts of the last `days` days, newest first, as JSON: date, start, end, sport, minutes, strain, average and max heart rate, kcal, distance km, minutes per heart-rate zone 0-5; plus totals. Read-only.', inputSchema: { type: 'object', properties: { days: DAYS }, additionalProperties: false }, annotations: RO },
  { name: 'get_body_measurements', title: 'WHOOP body', description: 'Current height (m), weight (kg), BMI and max heart rate as JSON. Read-only.', inputSchema: { type: 'object', properties: {}, additionalProperties: false }, annotations: RO },
];

/* ---------- small helpers ---------- */
const r1 = (x) => (typeof x === 'number' && Number.isFinite(x) ? Math.round(x * 10) / 10 : null);
const r0 = (x) => (typeof x === 'number' && Number.isFinite(x) ? Math.round(x) : null);
const min = (ms) => (typeof ms === 'number' && Number.isFinite(ms) ? Math.round(ms / 60000) : null);
const kcal = (kj) => (typeof kj === 'number' && Number.isFinite(kj) ? Math.round(kj / 4.184) : null);
const offMin = (off) => { const m = /^([+-])(\d{2}):?(\d{2})$/.exec(off || ''); return m ? (m[1] === '-' ? -1 : 1) * (+m[2] * 60 + +m[3]) : 0; };
/* the local wall-clock time of an instant, as "YYYY-MM-DDTHH:MM" */
const local = (iso, off) => { const t = Date.parse(iso); return Number.isFinite(t) ? new Date(t + offMin(off) * 60000).toISOString().slice(0, 16) : null; };
const localDate = (iso, off) => { const l = local(iso, off); return l && l.slice(0, 10); };
/* a cycle runs from falling asleep to falling asleep: its day is the one 12 hours after it starts */
const cycleDate = (c) => { const t = Date.parse(c.start); return Number.isFinite(t) ? new Date(t + offMin(c.timezone_offset) * 60000 + 12 * 3600e3).toISOString().slice(0, 10) : null; };
const state = (s) => (s === 'SCORED' ? 'scored' : s === 'PENDING_SCORE' ? 'pending' : s === 'UNSCORABLE' ? 'unscorable' : 'unknown');
const zone = (score) => (score == null ? null : score >= 67 ? 'green' : score >= 34 ? 'yellow' : 'red');
const avg = (rows, f) => { const v = rows.map(f).filter((x) => typeof x === 'number' && Number.isFinite(x)); return v.length ? r1(v.reduce((a, b) => a + b, 0) / v.length) : null; };
const days = (a) => { const n = Number(a && a.days); if (a && a.days !== undefined && !Number.isInteger(n)) throw new HttpError(400, 'invalid_params', 'days must be a whole number from 1 to 90.'); return Math.min(90, Math.max(1, n || 14)); };
const since = (n) => new Date(Date.now() - (n + 2) * 86400e3).toISOString();
/* the newest local date we know of, then keep only the last n local days counting back from it */
function lastDays(rows, n, todayHint) {
  const today = todayHint || todayOf(null);
  if (!today) return [];
  const first = new Date(Date.parse(today + 'T00:00:00Z') - (n - 1) * 86400e3).toISOString().slice(0, 10);
  return rows.filter((r) => r.date && r.date >= first && r.date <= today);
}
const todayOf = (off) => new Date(Date.now() + offMin(off) * 60000).toISOString().slice(0, 10);

/* ---------- shaping ---------- */
function sleepRow(s) {
  const sc = s.score || {}, st = sc.stage_summary || {}, need = sc.sleep_needed || {};
  const inBed = st.total_in_bed_time_milli, awake = st.total_awake_time_milli, nod = st.total_no_data_time_milli;
  const asleep = typeof inBed === 'number' ? inBed - (awake || 0) - (nod || 0) : null;
  const needMs = [need.baseline_milli, need.need_from_sleep_debt_milli, need.need_from_recent_strain_milli, need.need_from_recent_nap_milli].reduce((a, b) => a + (typeof b === 'number' ? b : 0), 0);
  return {
    date: localDate(s.end, s.timezone_offset), state: state(s.score_state), nap: !!s.nap, start: local(s.start, s.timezone_offset), end: local(s.end, s.timezone_offset),
    asleep_min: min(asleep), in_bed_min: min(inBed), awake_min: min(awake), no_data_min: min(nod), light_min: min(st.total_light_sleep_time_milli), deep_min: min(st.total_slow_wave_sleep_time_milli), rem_min: min(st.total_rem_sleep_time_milli),
    cycles: r0(st.sleep_cycle_count), disturbances: r0(st.disturbance_count),
    performance: r0(sc.sleep_performance_percentage), efficiency: r0(sc.sleep_efficiency_percentage), consistency: r0(sc.sleep_consistency_percentage), respiratory_rate: r1(sc.respiratory_rate),
    need_min: needMs ? min(needMs) : null, need_parts_min: { baseline: min(need.baseline_milli), debt: min(need.need_from_sleep_debt_milli), strain: min(need.need_from_recent_strain_milli), nap_credit: min(need.need_from_recent_nap_milli) },
    _id: s.id, _cycle: s.cycle_id, _off: s.timezone_offset,
  };
}
function recoveryRow(r, sleepById, cycleById) {
  const sc = r.score || {}, sl = sleepById.get(r.sleep_id), cy = cycleById.get(r.cycle_id);
  const score = r0(sc.recovery_score);
  return {
    date: sl ? sl.date : cy ? cycleDate(cy) : (r.created_at || '').slice(0, 10) || null, state: state(r.score_state),
    recovery: score, zone: zone(score), hrv_ms: r1(sc.hrv_rmssd_milli), rhr_bpm: r0(sc.resting_heart_rate), spo2: r1(sc.spo2_percentage), skin_temp_c: r1(sc.skin_temp_celsius), calibrating: !!sc.user_calibrating,
  };
}
function cycleRow(c) {
  const sc = c.score || {};
  return { date: cycleDate(c), in_progress: !c.end, state: state(c.score_state), strain: r1(sc.strain), kcal: kcal(sc.kilojoule), avg_hr: r0(sc.average_heart_rate), max_hr: r0(sc.max_heart_rate), steps: typeof c.step_count === 'number' ? c.step_count : null };
}
function workoutRow(w) {
  const sc = w.score || {}, z = sc.zone_durations || {}, t0 = Date.parse(w.start), t1 = Date.parse(w.end);
  return {
    _off: w.timezone_offset, date: localDate(w.start, w.timezone_offset), start: local(w.start, w.timezone_offset), end: local(w.end, w.timezone_offset), sport: typeof w.sport_name === 'string' ? w.sport_name : null, state: state(w.score_state),
    minutes: Number.isFinite(t0) && Number.isFinite(t1) ? Math.round((t1 - t0) / 60000) : null, strain: r1(sc.strain), avg_hr: r0(sc.average_heart_rate), max_hr: r0(sc.max_heart_rate), kcal: kcal(sc.kilojoule),
    distance_km: typeof sc.distance_meter === 'number' ? Math.round(sc.distance_meter / 10) / 100 : null, recorded_pct: r0(sc.percent_recorded),
    zones_min: ['zero', 'one', 'two', 'three', 'four', 'five'].map((k) => min(z['zone_' + k + '_milli'])),
  };
}
const strip = (rows) => rows.map(({ _id, _cycle, _off, ...rest }) => rest);

/* ---------- tools ---------- */
async function sleeps(wa, n) { return (await whoopAll(wa, '/activity/sleep', since(n))).map(sleepRow); }
async function cycles(wa, n) { return await whoopAll(wa, '/cycle', since(n)); }

export async function runTool(name, args, wa) {
  if (name === 'get_body_measurements') {
    const b = await whoopGet(wa, '/user/measurement/body');
    const h = typeof b.height_meter === 'number' ? b.height_meter : null, w = typeof b.weight_kilogram === 'number' ? b.weight_kilogram : null;
    return { height_m: h != null ? Math.round(h * 100) / 100 : null, weight_kg: r1(w), bmi: h && w ? r1(w / (h * h)) : null, max_hr: r0(b.max_heart_rate) };
  }
  if (name === 'get_workouts') {
    const n = days(args), rows = (await whoopAll(wa, '/activity/workout', since(n))).map(workoutRow);
    const keep = lastDays(rows, n, todayOf(rows.length ? rows[0]._off : null));
    return { days: n, workouts: strip(keep), totals: { count: keep.length, minutes: keep.reduce((a, w) => a + (w.minutes || 0), 0), kcal: keep.reduce((a, w) => a + (w.kcal || 0), 0), strain_avg: avg(keep, (w) => w.strain) } };
  }
  if (name === 'get_strain_history') {
    const n = days(args), cs = await cycles(wa, n), rows = cs.map(cycleRow);
    const keep = lastDays(rows, n, cs.length ? todayOf(cs[0].timezone_offset) : null);
    const done = keep.filter((r) => !r.in_progress);
    return { days: n, days_list: keep, avg: { strain: avg(done, (r) => r.strain), kcal: avg(done, (r) => r.kcal), avg_hr: avg(done, (r) => r.avg_hr), steps: avg(done, (r) => r.steps) } };
  }
  if (name === 'get_sleep_analysis') {
    const n = days(args), all = await sleeps(wa, n), keep = lastDays(all, n, todayOf(all.length ? all[0]._off : null));
    const nights = keep.filter((s) => !s.nap), naps = keep.filter((s) => s.nap), scored = nights.filter((s) => s.state === 'scored');
    return { days: n, nights: strip(nights), naps: strip(naps), avg: { asleep_min: avg(scored, (s) => s.asleep_min), deep_min: avg(scored, (s) => s.deep_min), rem_min: avg(scored, (s) => s.rem_min), performance: avg(scored, (s) => s.performance), efficiency: avg(scored, (s) => s.efficiency), consistency: avg(scored, (s) => s.consistency), respiratory_rate: avg(scored, (s) => s.respiratory_rate) } };
  }
  if (name === 'get_recovery_trends') {
    const n = days(args);
    const [recs, sl, cs] = await Promise.all([whoopAll(wa, '/recovery', since(n)), sleeps(wa, n), cycles(wa, n)]);
    const rows = recs.map((r) => recoveryRow(r, new Map(sl.map((s) => [s._id, s])), new Map(cs.map((c) => [c.id, c]))));
    const keep = lastDays(rows, n, cs.length ? todayOf(cs[0].timezone_offset) : null).sort((a, b) => (a.date < b.date ? 1 : -1));
    const scored = keep.filter((r) => r.state === 'scored');
    return { days: n, days_list: keep, avg: { recovery: avg(scored, (r) => r.recovery), hrv_ms: avg(scored, (r) => r.hrv_ms), rhr_bpm: avg(scored, (r) => r.rhr_bpm), spo2: avg(scored, (r) => r.spo2), skin_temp_c: avg(scored, (r) => r.skin_temp_c) } };
  }
  if (name === 'get_today') {
    const [recs, sl, cs] = await Promise.all([whoopAll(wa, '/recovery', since(2), 1), sleeps(wa, 2), cycles(wa, 2)]);
    const sById = new Map(sl.map((s) => [s._id, s])), cById = new Map(cs.map((c) => [c.id, c]));
    const rec = recs.length ? recoveryRow(recs[0], sById, cById) : null;
    const night = sl.find((s) => !s.nap) || null, cur = cs.length ? cycleRow(cs[0]) : null;
    const tday = cs.length ? todayOf(cs[0].timezone_offset) : null;
    const naps = tday ? sl.filter((s) => s.nap && s.date === tday) : [];
    return { today: tday, recovery: rec, sleep: night ? strip([night])[0] : null, naps: strip(naps), strain: cur };
  }
  throw new HttpError(400, 'invalid_params', 'Unknown tool.');
}
