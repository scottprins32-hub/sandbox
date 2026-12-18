# WHOOP connector for Claude

A small, read-only MCP server that lets Claude (and the planner artifact) read your WHOOP data through the official, free WHOOP API. It is a free alternative to paid hosted WHOOP connectors.

- **Read-only:** only GET calls to WHOOP. Nothing is written to your WHOOP account.
- **Stores nothing:** no database. Every Claude token is your WHOOP token, encrypted with AES-256-GCM using a key derived from `WHOOP_CLIENT_SECRET`, so only this server can open it.
- **No dependencies:** plain Node.js (20+), Vercel serverless functions.
- **Sign-in:** OAuth 2.1 with PKCE (S256) and dynamic client registration. Only `claude.ai` / `claude.com` redirect URIs are accepted. The real login happens at WHOOP.

## Tools (all return JSON, also as text)

| Tool | What it gives |
|---|---|
| `get_today` | Latest recovery, last night's sleep, today's naps and today's strain so far |
| `get_recovery_trends(days)` | Recovery %, zone, HRV, resting heart rate, SpO2, skin temperature per day, plus averages |
| `get_sleep_analysis(days)` | Sleep per night (minutes per stage, performance, efficiency, consistency, need), naps, averages |
| `get_strain_history(days)` | Strain, kcal, heart rate and steps per day, averages without the day in progress |
| `get_workouts(days)` | Each workout with sport, minutes, strain, heart rate, kcal, distance, heart-rate zones |
| `get_body_measurements` | Height, weight, BMI, max heart rate |

`days` is 1 to 90 (default 14). Dates are your local days; a night of sleep counts toward the day you woke up.

## Set-up

1. **WHOOP app.** Go to https://developer-dashboard.whoop.com, create a Team if asked, then **Create App**:
   - Name: anything, for example "Mijn Claude-koppeling".
   - Scopes: tick `read:recovery`, `read:cycles`, `read:sleep`, `read:workout`, `read:profile`, `read:body_measurement` (and `offline` if it is listed).
   - Redirect URI: `https://<your-vercel-domain>/callback`
   - Copy the **Client ID** and **Client Secret**.
   New apps start on the Sandbox tier (up to 10 WHOOP members); no review is needed for your own use.
2. **Vercel environment variables** (Project → Settings → Environment Variables, Production):
   - `WHOOP_CLIENT_ID`
   - `WHOOP_CLIENT_SECRET` (mark as Sensitive)
   - optional `ALLOWED_WHOOP_USER_IDS`: your WHOOP user id, so no other WHOOP account can use your app. If you connect with an account that is not on the list, the error page shows its id.
   Redeploy after changing variables.
3. **Claude.** Settings → Connectors → Add custom connector. Name `WHOOP`, URL `https://<your-vercel-domain>/mcp`. Connect, log in at WHOOP, allow.

## Development

```
npm test        # end-to-end test with an invented WHOOP: sign-in, PKCE, tokens, refresh, every tool
```

Changing `WHOOP_CLIENT_SECRET` signs everyone out (all tokens become unreadable), which is also how you revoke access in one go.
