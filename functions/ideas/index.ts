import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { Pool } from 'pg';
import { attachDatabasePool } from '@neon/functions';

// Idea Box "out-of-the-box" helper: a student's short prompt -> a few idea
// ideas via Google Gemini. The built-in list in src/data/ideas.js is primary;
// this is only the fallback for out-of-the-box requests (see IdeaBox.jsx).

const GEMINI_KEY = process.env.GEMINI_API_KEY;
const MODEL = 'gemini-2.5-flash';
const MAX_PROMPT = 300;
const MAX_IDEAS = 6;

const databaseUrl = process.env.DATABASE_URL;
let rateLimit: (ip: string) => Promise<boolean>;
if (databaseUrl) {
  const pool = new Pool({ connectionString: databaseUrl, max: 3 });
  attachDatabasePool(pool);
  rateLimit = async (ip: string) => {
    await pool.query(
      `CREATE TABLE IF NOT EXISTS idea_ai_requests (
         id BIGSERIAL PRIMARY KEY, ip TEXT NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
       )`
    );
    const { rows } = await pool.query<{ cnt: number }>(
      `SELECT COUNT(*)::int AS cnt FROM idea_ai_requests WHERE ip = $1 AND created_at > NOW() - INTERVAL '1 hour'`,
      [ip]
    );
    if ((rows[0]?.cnt ?? 0) >= 20) return false;
    await pool.query(`INSERT INTO idea_ai_requests (ip) VALUES ($1)`, [ip]);
    await pool.query(`DELETE FROM idea_ai_requests WHERE created_at < NOW() - INTERVAL '1 day'`); // keep it small
    return true;
  };
} else {
  rateLimit = async () => true;
}

function cleanPrompt(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const t = value.replace(/[\u0000-\u001F\u007F]+/g, ' ').trim();
  if (!t || t.length > MAX_PROMPT) return null;
  // Refuse anything that looks like a way to contact a student directly
  if (/[^\s@]+@[^\s@]+\.[^\s@]+/.test(t) || /\d[\d\s-]{9,}\d/.test(t)) return null;
  return t;
}

const SYSTEM_PROMPT =
  'You suggest startup and school-project ideas for Indian students in Classes 9 to 12, for the ' +
  'ORIGIN entrepreneurship club. Reply with JSON only: {"ideas":[{"title":"...","problem":"...",' +
  '"firstStep":"..."}]}, 3 to 4 items. Each idea must be something a school team can start safely ' +
  'and cheaply: no medical, financial-advice, or personal-data-collecting projects. Keep each field ' +
  'under 200 characters, plain language, no markdown.';

async function askGemini(prompt: string) {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${GEMINI_KEY}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: `${SYSTEM_PROMPT}\n\nStudent's request: ${prompt}` }] }],
        generationConfig: { responseMimeType: 'application/json', temperature: 0.8, maxOutputTokens: 1024 },
      }),
    }
  );
  if (!res.ok) throw new Error(`gemini_${res.status}`);
  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('gemini_empty');
  const parsed = JSON.parse(text);
  if (!Array.isArray(parsed?.ideas)) throw new Error('gemini_shape');
  return parsed.ideas.slice(0, MAX_IDEAS);
}

const app = new Hono();

app.use('*', cors({ origin: '*', allowMethods: ['POST', 'OPTIONS'], allowHeaders: ['Content-Type'], maxAge: 86400 }));

app.get('/health', (c) => c.json({ ok: true, service: 'origin-ideas', configured: Boolean(GEMINI_KEY) }));

async function handleAsk(c: any) {
  if (!GEMINI_KEY) return c.json({ ok: false, error: 'not_configured' }, 503);

  let body: Record<string, unknown>;
  try {
    body = await c.req.json();
  } catch {
    return c.json({ ok: false, error: 'invalid' }, 400);
  }

  const prompt = cleanPrompt(body?.prompt);
  if (!prompt) return c.json({ ok: false, error: 'invalid_prompt' }, 400);

  const ip = c.req.header('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (!(await rateLimit(ip))) return c.json({ ok: false, error: 'busy' }, 429);

  try {
    const ideas = await askGemini(prompt);
    return c.json({ ok: true, ideas });
  } catch {
    return c.json({ ok: false, error: 'ai_failed' }, 502);
  }
}

app.post('/', handleAsk);
app.post('/ask', handleAsk);

export default app;
