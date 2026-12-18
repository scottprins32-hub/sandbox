/* Vercel Node adapter: turns (req, res) into the plain route() call. */
import { route } from './core.js';

async function readBody(req) {
  if (req.body !== undefined && req.body !== null && !(Buffer.isBuffer(req.body))) {
    if (typeof req.body !== 'string') return req.body;
    return parse(req.headers['content-type'], req.body);
  }
  const chunks = []; let size = 0;
  for await (const c of req) { size += c.length; if (size > 1e6) throw new Error('too large'); chunks.push(c); }
  return parse(req.headers['content-type'], Buffer.concat(chunks).toString('utf8'));
}
function parse(type, text) {
  if (!text) return {};
  if (/application\/x-www-form-urlencoded/i.test(type || '')) return Object.fromEntries(new URLSearchParams(text));
  try { return JSON.parse(text); } catch { return {}; }
}
export function handler(name) {
  return async (req, res) => {
    let body = {};
    if (req.method === 'POST') { try { body = await readBody(req); } catch { res.statusCode = 413; res.end(); return; } }
    const u = new URL(req.url, 'http://x');
    const out = await route(name, { method: req.method, headers: req.headers, query: Object.fromEntries(u.searchParams), body });
    res.statusCode = out.status;
    for (const [k, v] of Object.entries(out.headers || {})) res.setHeader(k, v);
    res.end(out.body || '');
  };
}
