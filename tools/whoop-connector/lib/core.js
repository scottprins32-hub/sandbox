/*
 * WHOOP connector for claude.ai: a small, read-only MCP server with its own OAuth.
 *
 * How sign-in works (nothing is stored on the server):
 *  - claude.ai registers itself (/register) and sends the user to /authorize.
 *  - /authorize sends the user to WHOOP's own login. WHOOP sends them back to /callback.
 *  - /callback turns WHOOP's tokens into a sealed code for claude.ai; /token turns that code into
 *    an access token and a refresh token. Every token is the WHOOP token, encrypted with a key derived
 *    from WHOOP_CLIENT_SECRET (AES-256-GCM). Only this server can open them.
 *  - /mcp answers the MCP tools with the user's WHOOP data, fetched live, never stored.
 *
 * Environment (set in Vercel, never in code):
 *  WHOOP_CLIENT_ID, WHOOP_CLIENT_SECRET   from developer-dashboard.whoop.com
 *  ALLOWED_WHOOP_USER_IDS                 optional, comma-separated WHOOP user ids that may connect
 *  PUBLIC_URL                             optional, e.g. https://my-whoop.vercel.app (else taken from the request)
 */
import crypto from 'node:crypto';

export const WHOOP_AUTH = 'https://api.prod.whoop.com/oauth/oauth2/auth';
export const WHOOP_TOKEN = 'https://api.prod.whoop.com/oauth/oauth2/token';
export const WHOOP_API = 'https://api.prod.whoop.com/developer/v2';
const SCOPES = 'offline read:recovery read:cycles read:sleep read:workout read:profile read:body_measurement';
const REDIRECT_HOSTS = ['claude.ai', 'claude.com'];
const now = () => Date.now();

/* ---------- sealing ---------- */
const keys = new Map();
function key() {
  const secret = process.env.WHOOP_CLIENT_SECRET;
  if (!secret) throw new HttpError(500, 'server_error', 'WHOOP_CLIENT_SECRET is not set on the server.');
  if (!keys.has(secret)) keys.set(secret, Buffer.from(crypto.hkdfSync('sha256', secret, 'whoop-connector-v1', 'token-seal', 32)));
  return keys.get(secret);
}
export function seal(obj, purpose) {
  const iv = crypto.randomBytes(12), c = crypto.createCipheriv('aes-256-gcm', key(), iv);
  c.setAAD(Buffer.from(purpose));
  const ct = Buffer.concat([c.update(JSON.stringify(obj), 'utf8'), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), ct]).toString('base64url');
}
export function open(token, purpose) {
  try {
    if (typeof token !== 'string' || token.length < 40 || token.length > 8000) return null;
    const b = Buffer.from(token, 'base64url'), d = crypto.createDecipheriv('aes-256-gcm', key(), b.subarray(0, 12));
    d.setAAD(Buffer.from(purpose)); d.setAuthTag(b.subarray(12, 28));
    return JSON.parse(Buffer.concat([d.update(b.subarray(28)), d.final()]).toString('utf8'));
  } catch (e) { if (e instanceof HttpError) throw e; return null; }
}
const b64sha = (s) => crypto.createHash('sha256').update(s).digest('base64url');
const safeEq = (a, b) => typeof a === 'string' && typeof b === 'string' && a.length === b.length && crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));

export class HttpError extends Error {
  constructor(status, code, message, extra) { super(message); this.status = status; this.code = code; this.extra = extra; }
}

/* ---------- helpers ---------- */
const json = (status, body, headers = {}) => ({ status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...headers }, body: JSON.stringify(body) });
const redirect = (url, headers = {}) => ({ status: 302, headers: { location: url, 'cache-control': 'no-store', ...headers }, body: '' });
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const page = (status, title, text) => ({ status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' }, body: `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><body style="font:16px/1.5 system-ui,sans-serif;max-width:34rem;margin:3rem auto;padding:0 1rem;color:#222;background:#fafafa"><h1 style="font-size:1.3rem">${esc(title)}</h1><p>${esc(text)}</p></body>` });
function baseUrl(req) {
  if (process.env.PUBLIC_URL) return process.env.PUBLIC_URL.replace(/\/+$/, '');
  const host = String(req.headers['x-forwarded-host'] || req.headers.host || '').split(',')[0].trim();
  if (!/^[a-z0-9.-]+(:\d+)?$/i.test(host)) throw new HttpError(400, 'invalid_request', 'Bad host.');
  const proto = /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host) ? 'http' : 'https';
  return proto + '://' + host;
}
function redirectOk(u) {
  try {
    const x = new URL(u);
    if (x.protocol === 'https:' && REDIRECT_HOSTS.some((h) => x.hostname === h || x.hostname.endsWith('.' + h))) return true;
    return x.protocol === 'http:' && (x.hostname === 'localhost' || x.hostname === '127.0.0.1') && process.env.ALLOW_LOCALHOST_REDIRECT === '1';
  } catch { return false; }
}
function cookie(req, name) {
  for (const part of String(req.headers.cookie || '').split(';')) { const [k, ...v] = part.trim().split('='); if (k === name) return v.join('='); }
  return null;
}
function allowed(uid) {
  const list = String(process.env.ALLOWED_WHOOP_USER_IDS || '').split(',').map((s) => s.trim()).filter(Boolean);
  return !list.length || list.includes(String(uid));
}
function needEnv() {
  if (!process.env.WHOOP_CLIENT_ID || !process.env.WHOOP_CLIENT_SECRET) throw new HttpError(500, 'server_error', 'WHOOP_CLIENT_ID and WHOOP_CLIENT_SECRET must be set on the server.');
}

/* ---------- WHOOP calls ---------- */
async function whoopToken(params) {
  needEnv();
  const body = new URLSearchParams({ ...params, client_id: process.env.WHOOP_CLIENT_ID, client_secret: process.env.WHOOP_CLIENT_SECRET });
  const r = await fetch(WHOOP_TOKEN, { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded', accept: 'application/json' }, body });
  const d = await r.json().catch(() => ({}));
  if (!r.ok || !d.access_token) throw new HttpError(r.status >= 500 ? 502 : 400, 'invalid_grant', 'WHOOP refused the token request.');
  return { wa: d.access_token, wr: d.refresh_token || null, wexp: now() + Math.max(60, Number(d.expires_in) || 3600) * 1000 };
}
export async function whoopGet(wa, path, query) {
  const u = new URL(WHOOP_API + path);
  for (const [k, v] of Object.entries(query || {})) if (v != null) u.searchParams.set(k, v);
  const r = await fetch(u, { headers: { authorization: 'Bearer ' + wa, accept: 'application/json' } });
  if (r.status === 401) throw new HttpError(401, 'invalid_token', 'WHOOP no longer accepts this sign-in.');
  if (r.status === 429) throw new HttpError(429, 'rate_limited', 'WHOOP says: too many requests. Try again in a minute.');
  if (!r.ok) throw new HttpError(502, 'upstream_error', 'WHOOP could not be reached (' + r.status + ').');
  return r.json();
}
export async function whoopAll(wa, path, start, maxPages = 8) {
  const out = []; let next = null;
  for (let i = 0; i < maxPages; i++) {
    const d = await whoopGet(wa, path, { limit: 25, start, nextToken: next });
    out.push(...(Array.isArray(d.records) ? d.records : []));
    next = d.next_token || d.nextToken; if (!next) break;
  }
  return out;
}

/* ---------- OAuth endpoints ---------- */
function asMeta(req) {
  const b = baseUrl(req);
  return json(200, {
    issuer: b, authorization_endpoint: b + '/authorize', token_endpoint: b + '/token', registration_endpoint: b + '/register',
    response_types_supported: ['code'], grant_types_supported: ['authorization_code', 'refresh_token'],
    code_challenge_methods_supported: ['S256'], token_endpoint_auth_methods_supported: ['none'], scopes_supported: ['whoop'],
  }, { 'access-control-allow-origin': '*' });
}
function prMeta(req) {
  const b = baseUrl(req);
  return json(200, { resource: b + '/mcp', authorization_servers: [b], scopes_supported: ['whoop'], bearer_methods_supported: ['header'] }, { 'access-control-allow-origin': '*' });
}
function register(req) {
  const body = req.body || {}, uris = body.redirect_uris;
  if (!Array.isArray(uris) || !uris.length || uris.length > 5 || !uris.every((u) => typeof u === 'string' && redirectOk(u)))
    return json(400, { error: 'invalid_redirect_uri', error_description: 'Only claude.ai / claude.com redirect URIs are accepted.' });
  const client_id = seal({ r: uris, t: now() }, 'client');
  return json(201, { client_id, client_id_issued_at: Math.floor(now() / 1000), redirect_uris: uris, token_endpoint_auth_method: 'none', grant_types: ['authorization_code', 'refresh_token'], response_types: ['code'], client_name: typeof body.client_name === 'string' ? body.client_name.slice(0, 100) : undefined });
}
function authorize(req) {
  needEnv();
  const q = req.query, client = open(q.client_id, 'client');
  if (!client || !Array.isArray(client.r)) return page(400, 'Onbekende app', 'Deze koppeling is niet goed aangemeld. Verwijder de connector in Claude en voeg hem opnieuw toe.');
  const ru = q.redirect_uri || (client.r.length === 1 ? client.r[0] : null);
  if (!ru || !client.r.includes(ru) || !redirectOk(ru)) return page(400, 'Ongeldige terugkeerlink', 'De terugkeerlink hoort niet bij deze koppeling.');
  const back = (err) => { const u = new URL(ru); u.searchParams.set('error', err); if (q.state) u.searchParams.set('state', q.state); return redirect(u.toString()); };
  if (q.response_type !== 'code') return back('unsupported_response_type');
  if (q.code_challenge_method !== 'S256' || !/^[A-Za-z0-9_-]{43,128}$/.test(q.code_challenge || '')) return back('invalid_request');
  const nonce = crypto.randomBytes(6).toString('base64url');                     // 8 characters, as WHOOP asks
  const flow = seal({ n: nonce, cid: q.client_id, r: ru, cc: q.code_challenge, s: q.state || null, exp: now() + 10 * 60e3 }, 'flow');
  const b = baseUrl(req), u = new URL(WHOOP_AUTH);
  u.searchParams.set('client_id', process.env.WHOOP_CLIENT_ID); u.searchParams.set('redirect_uri', b + '/callback');
  u.searchParams.set('response_type', 'code'); u.searchParams.set('scope', SCOPES); u.searchParams.set('state', nonce);
  return redirect(u.toString(), { 'set-cookie': `wc_flow=${flow}; Path=/callback; Max-Age=600; HttpOnly; Secure; SameSite=Lax` });
}
async function callback(req) {
  const q = req.query, flow = open(cookie(req, 'wc_flow'), 'flow'), clear = { 'set-cookie': 'wc_flow=; Path=/callback; Max-Age=0; HttpOnly; Secure; SameSite=Lax' };
  if (!flow || flow.exp < now()) return page(400, 'Verlopen', 'Het inloggen duurde te lang of begon niet hier. Probeer opnieuw te verbinden vanuit Claude.');
  if (!safeEq(String(q.state || ''), flow.n)) return page(400, 'Ongeldig verzoek', 'Dit verzoek hoort niet bij het inloggen dat je startte. Probeer opnieuw te verbinden vanuit Claude.');
  const back = (params) => { const u = new URL(flow.r); for (const [k, v] of Object.entries(params)) u.searchParams.set(k, v); if (flow.s) u.searchParams.set('state', flow.s); return redirect(u.toString(), clear); };
  if (q.error || !q.code) return back({ error: 'access_denied' });
  const t = await whoopToken({ grant_type: 'authorization_code', code: q.code, redirect_uri: baseUrl(req) + '/callback' });
  const prof = await whoopGet(t.wa, '/user/profile/basic');
  if (!allowed(prof.user_id)) return page(403, 'Geen toegang', `Dit WHOOP-account (id ${prof.user_id}) staat niet in ALLOWED_WHOOP_USER_IDS van deze server.`);
  const code = seal({ ...t, uid: prof.user_id, cc: flow.cc, r: flow.r, cid: flow.cid, exp: now() + 5 * 60e3 }, 'code');
  return back({ code });
}
function issue(t, uid, cid) {
  return json(200, {
    access_token: seal({ wa: t.wa, uid, exp: t.wexp }, 'access'), token_type: 'Bearer',
    expires_in: Math.max(30, Math.floor((t.wexp - now()) / 1000) - 60), scope: 'whoop',
    ...(t.wr ? { refresh_token: seal({ wr: t.wr, uid, cid }, 'refresh') } : {}),
  });
}
async function token(req) {
  const p = req.body || {}, err = (e, d, s = 400) => json(s, { error: e, error_description: d });
  if (p.grant_type === 'authorization_code') {
    const c = open(p.code, 'code');
    if (!c || c.exp < now()) return err('invalid_grant', 'The code is invalid or expired.');
    if (p.redirect_uri && p.redirect_uri !== c.r) return err('invalid_grant', 'redirect_uri does not match.');
    if (p.client_id && p.client_id !== c.cid) return err('invalid_grant', 'client_id does not match.');
    if (typeof p.code_verifier !== 'string' || !safeEq(b64sha(p.code_verifier), c.cc)) return err('invalid_grant', 'PKCE check failed.');
    return issue(c, c.uid, c.cid);
  }
  if (p.grant_type === 'refresh_token') {
    const r = open(p.refresh_token, 'refresh');
    if (!r || !r.wr) return err('invalid_grant', 'The refresh token is invalid.');
    if (!allowed(r.uid)) return err('invalid_grant', 'This WHOOP account may no longer connect.');
    const t = await whoopToken({ grant_type: 'refresh_token', refresh_token: r.wr, scope: 'offline' });
    return issue(t, r.uid, r.cid);
  }
  return err('unsupported_grant_type', 'Only authorization_code and refresh_token are supported.');
}

/* ---------- MCP ---------- */
import { TOOLS, runTool } from './tools.js';
const PROTOCOLS = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];
function bearer(req) {
  const m = /^Bearer\s+(.+)$/i.exec(String(req.headers.authorization || ''));
  const a = m && open(m[1].trim(), 'access');
  if (!a || !a.wa || a.exp < now() || !allowed(a.uid)) {
    throw new HttpError(401, 'invalid_token', 'Sign in again.', { 'www-authenticate': `Bearer error="invalid_token", resource_metadata="${baseUrl(req)}/.well-known/oauth-protected-resource"` });
  }
  return a;
}
async function rpc(msg, a) {
  if (!msg || msg.jsonrpc !== '2.0' || typeof msg.method !== 'string') return { jsonrpc: '2.0', id: msg && msg.id != null ? msg.id : null, error: { code: -32600, message: 'Invalid request' } };
  const isNote = msg.id === undefined || msg.id === null;
  const ok = (result) => (isNote ? null : { jsonrpc: '2.0', id: msg.id, result });
  const fail = (code, message) => (isNote ? null : { jsonrpc: '2.0', id: msg.id, error: { code, message } });
  switch (msg.method) {
    case 'initialize': {
      const v = msg.params && msg.params.protocolVersion;
      return ok({ protocolVersion: PROTOCOLS.includes(v) ? v : PROTOCOLS[1], capabilities: { tools: { listChanged: false } }, serverInfo: { name: 'whoop-connector', version: '1.0.0' },
        instructions: 'Read-only WHOOP data: recovery, sleep, strain, workouts and body measurements. Every tool returns JSON (also as text). Start with get_today. Days are the user\'s local days; a night of sleep counts toward the day the user woke up.' });
    }
    case 'ping': return ok({});
    case 'tools/list': return ok({ tools: TOOLS });
    case 'tools/call': {
      const name = msg.params && msg.params.name, args = (msg.params && msg.params.arguments) || {};
      if (!TOOLS.some((t) => t.name === name)) return fail(-32602, 'Unknown tool: ' + name);
      try {
        const data = await runTool(name, args, a.wa);
        return ok({ content: [{ type: 'text', text: JSON.stringify(data) }], structuredContent: data, isError: false });
      } catch (e) {
        if (e instanceof HttpError && e.status === 401) throw new HttpError(401, 'invalid_token', 'Sign in again.', { 'www-authenticate': `Bearer error="invalid_token", resource_metadata="${a.base}/.well-known/oauth-protected-resource"` });
        const text = e instanceof HttpError ? e.message : 'Something went wrong while reading WHOOP.';
        return ok({ content: [{ type: 'text', text }], isError: true });
      }
    }
    default:
      if (msg.method.startsWith('notifications/')) return null;
      return fail(-32601, 'Method not found: ' + msg.method);
  }
}
async function mcp(req) {
  if (req.method === 'GET') return { status: 405, headers: { allow: 'POST' }, body: '' };
  if (req.method === 'DELETE') return { status: 204, headers: {}, body: '' };
  const a = bearer(req); a.base = baseUrl(req);
  const body = req.body;
  if (Array.isArray(body)) {
    const out = (await Promise.all(body.map((m) => rpc(m, a)))).filter(Boolean);
    return out.length ? json(200, out) : { status: 202, headers: {}, body: '' };
  }
  const r = await rpc(body, a);
  return r ? json(200, r) : { status: 202, headers: {}, body: '' };
}

/* ---------- router ---------- */
export const ROUTES = {
  'as-meta': asMeta, 'pr-meta': prMeta, register, authorize, callback, token, mcp,
  home: () => page(200, 'WHOOP-connector', 'Deze server koppelt je WHOOP aan Claude. Voeg in Claude een eigen connector toe met de link van deze site, eindigend op /mcp.'),
};
const METHODS = { register: ['POST'], token: ['POST'], mcp: ['POST', 'GET', 'DELETE'] };
export async function route(name, req) {
  try {
    if (req.method === 'OPTIONS') return { status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'GET, POST, OPTIONS', 'access-control-allow-headers': 'authorization, content-type, mcp-protocol-version, mcp-session-id' }, body: '' };
    const fn = ROUTES[name]; if (!fn) return json(404, { error: 'not_found' });
    const allow = METHODS[name] || ['GET'];
    if (!allow.includes(req.method)) return { status: 405, headers: { allow: allow.join(', ') }, body: '' };
    return await fn(req);
  } catch (e) {
    if (e instanceof HttpError) return json(e.status, { error: e.code, error_description: e.message }, e.extra || {});
    console.error(e && e.stack ? e.stack.split('\n')[0] : 'error');
    return json(500, { error: 'server_error' });
  }
}
