import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { Pool } from 'pg';
import { attachDatabasePool } from '@neon/functions';

// Idea Box chatbox helper: multi-turn student chat + structured project ideas
// via Groq (free tier, OpenAI-compatible). The built-in list in src/data/ideas.js
// is primary; this powers the interactive chatbox in IdeaBox.jsx.

const GROQ_KEY = process.env.GROQ_API_KEY;
const MODEL = 'openai/gpt-oss-120b';
const MAX_PROMPT = 300;
const MAX_HISTORY_TEXT = 600;
const MAX_HISTORY_TURNS = 8;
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
    await pool.query(`DELETE FROM idea_ai_requests WHERE created_at < NOW() - INTERVAL '1 day'`);
    return true;
  };
} else {
  rateLimit = async () => true;
}

function cleanText(value: unknown, maxLen: number): string | null {
  if (typeof value !== 'string') return null;
  const t = value.replace(/[\u0000-\u001F\u007F]+/g, ' ').trim();
  if (!t || t.length > maxLen) return null;
  if (/[^\s@]+@[^\s@]+\.[^\s@]+/.test(t) || /\d[\d\s-]{9,}\d/.test(t)) return null;
  return t;
}

type ChatTurn = { role: 'user' | 'assistant'; content: string };

function cleanHistory(raw: unknown): ChatTurn[] {
  if (!Array.isArray(raw)) return [];
  const turns: ChatTurn[] = [];
  for (const item of raw.slice(-MAX_HISTORY_TURNS)) {
    if (!item || typeof item !== 'object') continue;
    const role = (item as Record<string, unknown>).role;
    if (role !== 'user' && role !== 'assistant') continue;
    const text = cleanText((item as Record<string, unknown>).text, MAX_HISTORY_TEXT);
    if (!text) continue;
    turns.push({ role, content: text });
  }
  return turns;
}

const SYSTEM_PROMPT =
  'You are the ORIGIN Idea Box mentor helping Indian school students (Classes 9 to 12) brainstorm ' +
  'and refine safe, low-cost student projects. Reply with JSON only: ' +
  '{"reply":"1-3 short plain sentences directly answering or coaching the student",' +
  '"ideas":[{"title":"...","problem":"...","firstStep":"..."}]}. ' +
  'Include 2 to 4 items in "ideas" when suggesting new project directions, or 0 to 2 when answering a ' +
  'follow-up question. Never suggest medical, financial-advice, or personal-data-collecting projects. ' +
  'Keep each field under 200 characters, plain language, no markdown.';

async function askGroq(prompt: string, history: ChatTurn[]) {
  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${GROQ_KEY}` },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        ...history,
        { role: 'user', content: prompt },
      ],
      response_format: { type: 'json_object' },
      temperature: 0.75,
      max_tokens: 1200,
    }),
  });
  if (!res.ok) throw new Error(`groq_${res.status}`);
  const data = await res.json();
  const text = data?.choices?.[0]?.message?.content;
  if (!text) throw new Error('groq_empty');
  const parsed = JSON.parse(text);
  const reply = typeof parsed?.reply === 'string' ? parsed.reply.trim().slice(0, 600) : '';
  const ideas = Array.isArray(parsed?.ideas) ? parsed.ideas.slice(0, MAX_IDEAS) : [];
  if (!reply && ideas.length === 0) throw new Error('groq_shape');
  return { reply, ideas };
}

const app = new Hono();

app.use('*', cors({ origin: '*', allowMethods: ['GET', 'POST', 'OPTIONS'], allowHeaders: ['Content-Type'], maxAge: 86400 }));

app.get('/health', (c) => c.json({ ok: true, service: 'origin-ideas', configured: Boolean(GROQ_KEY) }));

async function handleAsk(c: any) {
  if (!GROQ_KEY) return c.json({ ok: false, error: 'not_configured' }, 503);

  let body: Record<string, unknown>;
  try {
    body = await c.req.json();
  } catch {
    return c.json({ ok: false, error: 'invalid' }, 400);
  }

  const prompt = cleanText(body?.prompt, MAX_PROMPT);
  if (!prompt) return c.json({ ok: false, error: 'invalid_prompt' }, 400);
  const history = cleanHistory(body?.history);

  const ip = c.req.header('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (!(await rateLimit(ip))) return c.json({ ok: false, error: 'busy' }, 429);

  try {
    const { reply, ideas } = await askGroq(prompt, history);
    return c.json({ ok: true, reply, ideas });
  } catch {
    return c.json({ ok: false, error: 'ai_failed' }, 502);
  }
}

app.post('/', handleAsk);
app.post('/ask', handleAsk);

export default app;
