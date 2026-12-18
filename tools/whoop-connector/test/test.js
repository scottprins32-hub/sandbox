/* End-to-end test with an invented WHOOP: registration, sign-in, PKCE, tokens, refresh, every tool, and the refusals. No network. */
import crypto from 'node:crypto';
process.env.WHOOP_CLIENT_ID = 'test-client';
process.env.WHOOP_CLIENT_SECRET = 'test-secret-' + crypto.randomBytes(8).toString('hex');
process.env.PUBLIC_URL = 'https://whoop.example.test';
const { route } = await import('../lib/core.js');

let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
const H = (o = {}) => ({ host: 'whoop.example.test', ...o });
const call = (name, { method = 'GET', query = {}, body, headers } = {}) => route(name, { method, query, body, headers: H(headers) });

/* ---- invented WHOOP ---- */
const D = (d) => new Date(Date.now() - d * 86400e3);
const iso = (d, h) => { const x = D(d); x.setUTCHours(h, 0, 0, 0); return x.toISOString(); };
const sleepsF = [0, 1, 2, 3].map((d) => ({ id: 'sl-' + d, cycle_id: 100 + d, start: iso(d + 1, 22), end: iso(d, 6), timezone_offset: '+01:00', nap: false, score_state: 'SCORED',
  score: { stage_summary: { total_in_bed_time_milli: 8 * 3600e3, total_awake_time_milli: 30 * 60e3, total_no_data_time_milli: 0, total_light_sleep_time_milli: 4 * 3600e3, total_slow_wave_sleep_time_milli: 90 * 60e3, total_rem_sleep_time_milli: 2 * 3600e3, sleep_cycle_count: 4, disturbance_count: 3 },
    sleep_needed: { baseline_milli: 7.5 * 3600e3, need_from_sleep_debt_milli: 10 * 60e3, need_from_recent_strain_milli: 5 * 60e3, need_from_recent_nap_milli: 0 }, respiratory_rate: 15.2, sleep_performance_percentage: 90, sleep_consistency_percentage: 80, sleep_efficiency_percentage: 93.4 } }));
const cyclesF = [0, 1, 2, 3].map((d) => ({ id: 100 + d, start: iso(d + 1, 22), end: d === 0 ? undefined : iso(d, 22), timezone_offset: '+01:00', score_state: 'SCORED', score: { strain: 10 + d, kilojoule: 8368, average_heart_rate: 70, max_heart_rate: 160 }, step_count: 8000 + d }));
const recF = [0, 1, 2, 3].map((d) => ({ cycle_id: 100 + d, sleep_id: 'sl-' + d, score_state: d === 0 ? 'PENDING_SCORE' : 'SCORED', score: d === 0 ? undefined : { user_calibrating: false, recovery_score: 40 + d * 10, resting_heart_rate: 50, hrv_rmssd_milli: 60.55, spo2_percentage: 97, skin_temp_celsius: 33.1 } }));
const workF = [{ id: 'w1', start: iso(1, 17), end: iso(1, 18), timezone_offset: '+01:00', sport_name: 'running', score_state: 'SCORED', score: { strain: 12.3, average_heart_rate: 140, max_heart_rate: 175, kilojoule: 2092, percent_recorded: 100, distance_meter: 10230, zone_durations: { zone_zero_milli: 0, zone_one_milli: 600000, zone_two_milli: 1200000, zone_three_milli: 1200000, zone_four_milli: 600000, zone_five_milli: 0 } } }];
const tokens = { code: 'whoop-code-1', access: new Set(), refresh: new Set() }; let n = 0, seen = [];
global.fetch = async (url, opt = {}) => {
  const u = new URL(url); seen.push(u.pathname);
  const res = (status, body) => ({ ok: status < 400, status, json: async () => body });
  if (u.pathname === '/oauth/oauth2/token') {
    const p = Object.fromEntries(new URLSearchParams(opt.body));
    if (p.client_id !== 'test-client' || p.client_secret !== process.env.WHOOP_CLIENT_SECRET) return res(401, {});
    if (p.grant_type === 'authorization_code' && p.code !== tokens.code) return res(400, {});
    if (p.grant_type === 'refresh_token' && !tokens.refresh.has(p.refresh_token)) return res(400, {});
    if (p.grant_type === 'refresh_token') { tokens.refresh.delete(p.refresh_token); tokens.access.clear(); }   // WHOOP: the old access token stops working
    const a = 'wa' + (++n), r = 'wr' + n; tokens.access.add(a); tokens.refresh.add(r);
    return res(200, { access_token: a, refresh_token: r, expires_in: 3600, token_type: 'bearer' });
  }
  const auth = (opt.headers || {}).authorization || '';
  if (!tokens.access.has(auth.replace('Bearer ', ''))) return res(401, {});
  const page = (all) => { const lim = +u.searchParams.get('limit'), start = +(u.searchParams.get('nextToken') || 0); return res(200, { records: all.slice(start, start + Math.min(lim, 2)), next_token: start + 2 < all.length ? String(start + 2) : null }); };
  if (u.pathname === '/developer/v2/user/profile/basic') return res(200, { user_id: 4242, email: 'x@example.com', first_name: 'Test', last_name: 'User' });
  if (u.pathname === '/developer/v2/user/measurement/body') return res(200, { height_meter: 1.9, weight_kilogram: 92.4, max_heart_rate: 196 });
  if (u.pathname === '/developer/v2/activity/sleep') return page(sleepsF);
  if (u.pathname === '/developer/v2/cycle') return page(cyclesF);
  if (u.pathname === '/developer/v2/recovery') return page(recF);
  if (u.pathname === '/developer/v2/activity/workout') return page(workF);
  return res(404, {});
};

/* ---- metadata ---- */
let r = await call('as-meta'); let j = JSON.parse(r.body);
ok(r.status === 200 && j.token_endpoint === 'https://whoop.example.test/token' && j.code_challenge_methods_supported[0] === 'S256', 'authorization server metadata');
r = await call('pr-meta'); j = JSON.parse(r.body); ok(j.resource === 'https://whoop.example.test/mcp' && j.authorization_servers[0] === 'https://whoop.example.test', 'protected resource metadata');

/* ---- MCP without a token: 401 with resource metadata ---- */
r = await call('mcp', { method: 'POST', body: { jsonrpc: '2.0', id: 1, method: 'tools/list' } });
ok(r.status === 401 && /resource_metadata="https:\/\/whoop\.example\.test\/\.well-known\/oauth-protected-resource"/.test(r.headers['www-authenticate']), 'mcp without token: 401 + WWW-Authenticate');

/* ---- registration ---- */
r = await call('register', { method: 'POST', body: { redirect_uris: ['https://evil.example.com/cb'] } }); ok(r.status === 400, 'register refuses a foreign redirect');
r = await call('register', { method: 'POST', body: { redirect_uris: ['https://claude.ai/api/mcp/auth_callback'], client_name: 'Claude' } }); j = JSON.parse(r.body);
ok(r.status === 201 && j.client_id, 'register accepts claude.ai'); const client_id = j.client_id, RU = 'https://claude.ai/api/mcp/auth_callback';

/* ---- authorize ---- */
const verifier = crypto.randomBytes(40).toString('base64url'), challenge = crypto.createHash('sha256').update(verifier).digest('base64url');
r = await call('authorize', { query: { response_type: 'code', client_id, redirect_uri: 'https://claude.ai/other', code_challenge: challenge, code_challenge_method: 'S256', state: 'st1' } });
ok(r.status === 400, 'authorize refuses a redirect_uri that was not registered');
r = await call('authorize', { query: { response_type: 'code', client_id, redirect_uri: RU, code_challenge: challenge, code_challenge_method: 'plain', state: 'st1' } });
ok(r.status === 302 && /error=invalid_request/.test(r.headers.location), 'authorize refuses plain PKCE');
r = await call('authorize', { query: { response_type: 'code', client_id, redirect_uri: RU, code_challenge: challenge, code_challenge_method: 'S256', state: 'st1' } });
const loc = new URL(r.headers.location), nonce = loc.searchParams.get('state'), ck = r.headers['set-cookie'].split(';')[0];
ok(r.status === 302 && loc.origin + loc.pathname === 'https://api.prod.whoop.com/oauth/oauth2/auth' && nonce.length === 8 && /offline/.test(loc.searchParams.get('scope')) && loc.searchParams.get('redirect_uri') === 'https://whoop.example.test/callback', 'authorize sends to WHOOP with an 8-char state and the offline scope');
ok(/HttpOnly/.test(r.headers['set-cookie']) && /Secure/.test(r.headers['set-cookie']) && /SameSite=Lax/.test(r.headers['set-cookie']), 'flow cookie is HttpOnly, Secure, Lax');

/* ---- callback ---- */
r = await call('callback', { query: { code: tokens.code, state: 'wrongone' }, headers: { cookie: ck } }); ok(r.status === 400, 'callback refuses a wrong state');
r = await call('callback', { query: { code: tokens.code, state: nonce } }); ok(r.status === 400, 'callback refuses without the flow cookie');
r = await call('callback', { query: { error: 'access_denied', state: nonce }, headers: { cookie: ck } }); ok(r.status === 302 && /error=access_denied/.test(r.headers.location) && /state=st1/.test(r.headers.location), 'callback passes a WHOOP refusal back to Claude');
process.env.ALLOWED_WHOOP_USER_IDS = '1,2';
r = await call('callback', { query: { code: tokens.code, state: nonce }, headers: { cookie: ck } }); ok(r.status === 403 && /4242/.test(r.body), 'callback refuses a WHOOP account that is not allowed, and names its id');
process.env.ALLOWED_WHOOP_USER_IDS = '4242';
r = await call('callback', { query: { code: tokens.code, state: nonce }, headers: { cookie: ck } });
const back = new URL(r.headers.location), code = back.searchParams.get('code');
ok(r.status === 302 && back.origin + back.pathname === RU && back.searchParams.get('state') === 'st1' && code, 'callback returns to Claude with a code and the original state');

/* ---- token ---- */
r = await call('token', { method: 'POST', body: { grant_type: 'authorization_code', code, redirect_uri: RU, client_id, code_verifier: 'x'.repeat(43) } }); ok(r.status === 400, 'token refuses a wrong PKCE verifier');
r = await call('token', { method: 'POST', body: { grant_type: 'authorization_code', code, redirect_uri: 'https://claude.ai/x', client_id, code_verifier: verifier } }); ok(r.status === 400, 'token refuses a different redirect_uri');
r = await call('token', { method: 'POST', body: { grant_type: 'authorization_code', code, redirect_uri: RU, client_id, code_verifier: verifier } }); j = JSON.parse(r.body);
ok(r.status === 200 && j.access_token && j.refresh_token && j.token_type === 'Bearer' && j.expires_in > 3000, 'token gives an access and a refresh token');
ok(!j.access_token.includes('wa') || !/wa\d/.test(Buffer.from(j.access_token, 'base64url').toString('latin1')), 'the WHOOP token is not readable inside the access token');
let access = j.access_token; const refresh = j.refresh_token;

/* ---- MCP ---- */
const rpc = async (method, params, tok = access) => { const x = await call('mcp', { method: 'POST', body: { jsonrpc: '2.0', id: 7, method, params }, headers: { authorization: 'Bearer ' + tok } }); return { status: x.status, j: x.body ? JSON.parse(x.body) : null }; };
let m = await rpc('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 't', version: '1' } });
ok(m.status === 200 && m.j.result.protocolVersion === '2025-06-18' && m.j.result.capabilities.tools, 'initialize');
r = await call('mcp', { method: 'POST', body: { jsonrpc: '2.0', method: 'notifications/initialized' }, headers: { authorization: 'Bearer ' + access } }); ok(r.status === 202, 'notification gets 202');
m = await rpc('tools/list'); const names = m.j.result.tools.map((t) => t.name);
ok(names.join() === 'get_today,get_recovery_trends,get_sleep_analysis,get_strain_history,get_workouts,get_body_measurements' && m.j.result.tools.every((t) => t.annotations.readOnlyHint), 'tools/list: six read-only tools');
const tool = async (name, args = {}) => { const x = await rpc('tools/call', { name, arguments: args }); return x.j.result; };
let t = await tool('get_body_measurements'); ok(t.structuredContent.bmi === 25.6 && t.structuredContent.max_hr === 196 && JSON.parse(t.content[0].text).weight_kg === 92.4, 'get_body_measurements: BMI worked out, JSON in text too');
t = (await tool('get_recovery_trends', { days: 3 })).structuredContent;
ok(t.days_list.length === 3 && t.days_list[0].state === 'pending' && t.days_list[1].recovery === 50 && t.days_list[1].zone === 'yellow' && t.days_list[1].hrv_ms === 60.6, 'get_recovery_trends: 3 days, newest first, pending today, zone, rounding');
ok(t.avg.recovery === 55 && t.days_list.every((d, i, a) => !i || a[i - 1].date > d.date), 'get_recovery_trends: averages only over scored days, dates descending');
ok(seen.filter((p) => p === '/developer/v2/recovery').length >= 2, 'pagination followed (pages of 2 in the fake)');
t = (await tool('get_sleep_analysis', { days: 2 })).structuredContent;
ok(t.nights.length === 2 && t.nights[0].asleep_min === 450 && t.nights[0].deep_min === 90 && t.nights[0].need_min === 465 && t.nights[0].efficiency === 93 && !('_id' in t.nights[0]), 'get_sleep_analysis: minutes, need, rounding, no internal fields');
t = (await tool('get_strain_history', { days: 4 })).structuredContent;
ok(t.days_list[0].in_progress && t.days_list[0].kcal === 2000 && t.avg.strain === 12 && t.days_list.length === 4, 'get_strain_history: day in progress, kcal from kJ, average without today');
t = (await tool('get_workouts', { days: 7 })).structuredContent;
ok(t.workouts.length === 1 && t.workouts[0].sport === 'running' && t.workouts[0].minutes === 60 && t.workouts[0].distance_km === 10.23 && t.workouts[0].zones_min.join() === '0,10,20,20,10,0' && t.totals.kcal === 500, 'get_workouts');
t = (await tool('get_today')).structuredContent;
ok(t.recovery && t.recovery.state === 'pending' && t.sleep && t.sleep.asleep_min === 450 && t.strain && t.strain.in_progress, 'get_today');
let e = await tool('get_workouts', { days: 'many' }); ok(e.isError && /whole number/.test(e.content[0].text), 'bad days gives a tool error, not a crash');
m = await rpc('tools/call', { name: 'nope' }); ok(m.j.error && m.j.error.code === -32602, 'unknown tool');
m = await rpc('tools/list', {}, access.slice(0, -4) + 'AAAA'); ok(m.status === 401, 'a tampered token is refused');

/* ---- refresh ---- */
r = await call('token', { method: 'POST', body: { grant_type: 'refresh_token', refresh_token: refresh } }); j = JSON.parse(r.body);
ok(r.status === 200 && j.access_token && j.refresh_token && j.refresh_token !== refresh, 'refresh gives new tokens (rotation)');
r = await call('token', { method: 'POST', body: { grant_type: 'refresh_token', refresh_token: refresh } }); ok(r.status === 400, 'an old refresh token is refused after rotation');
m = await rpc('tools/list', {}, access); ok(m.status === 200, 'tools/list needs no WHOOP call, so the old token still lists tools');
const x = await call('mcp', { method: 'POST', body: { jsonrpc: '2.0', id: 9, method: 'tools/call', params: { name: 'get_body_measurements', arguments: {} } }, headers: { authorization: 'Bearer ' + access } });
ok(x.status === 401, 'after WHOOP invalidated the old token, the tool call answers 401 so Claude refreshes');
access = j.access_token; m = await rpc('tools/call', { name: 'get_body_measurements', arguments: {} }); ok(m.j.result.structuredContent.height_m === 1.9, 'the new access token works');
process.env.ALLOWED_WHOOP_USER_IDS = '1'; m = await rpc('tools/list'); ok(m.status === 401, 'removing the user from the allow list locks the token out'); process.env.ALLOWED_WHOOP_USER_IDS = '4242';

/* ---- misc ---- */
r = await call('token', { method: 'GET' }); ok(r.status === 405, 'GET on /token is not allowed');
r = await call('mcp', { method: 'GET', headers: { authorization: 'Bearer ' + access } }); ok(r.status === 405, 'GET on /mcp: 405 (no SSE stream)');
r = await call('home'); ok(r.status === 200 && /connector/.test(r.body), 'home page');
console.log(fails ? fails + ' FAILED' : 'all passed'); process.exit(fails ? 1 : 0);
