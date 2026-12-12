import { createHash } from 'node:crypto';
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { Pool } from 'pg';
import { attachDatabasePool } from '@neon/functions';

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error('DATABASE_URL is required');
}

const pool = new Pool({
  connectionString: databaseUrl,
  max: 5,
});
attachDatabasePool(pool);

const LIMITS = {
  perEmailPerHour: 5,
  rowsPerHour: 60,
  rowsPerDay: 300,
  bodyChars: 20000,
};

const MAX_LENGTH: Record<string, number> = {
  name: 100,
  email: 254,
  phone: 30,
  org: 200,
  city: 100,
  role: 100,
  availability: 100,
  portfolio: 500,
  notes: 3000,
};

const TRACKS = new Set(['school', 'student', 'contributor', 'intern']);

const ENQUIRY_FIELDS = {
  required: ['name', 'email', 'org', 'city'],
  optional: ['notes'],
};

const INTERN_FIELDS = {
  required: ['name', 'email', 'phone', 'org', 'city', 'role', 'availability', 'notes'],
  optional: ['portfolio'],
};

function cleanText(value: string, keepLines: boolean): string {
  if (keepLines) {
    return value
      .replace(/\r\n?/g, '\n')
      .replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, '')
      .trim();
  }
  return value.replace(/[\u0000-\u001F\u007F\u2028\u2029]+/g, ' ').trim();
}

type ValidationResult =
  | { error: string }
  | { track: string; fields: Record<string, string>; clientSubmittedAt: string | null };

function validatePayload(data: Record<string, unknown>): ValidationResult {
  const track = data.track;
  if (typeof track !== 'string' || !TRACKS.has(track)) {
    return { error: 'invalid' };
  }

  const spec = track === 'intern' ? INTERN_FIELDS : ENQUIRY_FIELDS;
  const keys = [...spec.required, ...spec.optional];
  const fields: Record<string, string> = {};

  for (const key of keys) {
    const raw = data[key] === undefined || data[key] === null ? '' : data[key];
    if (typeof raw !== 'string') {
      return { error: 'invalid' };
    }
    const text = cleanText(raw, key === 'notes');
    if (text.length > MAX_LENGTH[key]) {
      return { error: 'too_long' };
    }
    if (!text && spec.required.includes(key)) {
      return { error: 'missing' };
    }
    fields[key] = text;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    return { error: 'email' };
  }
  if (fields.portfolio && !/^https?:\/\/\S+$/i.test(fields.portfolio)) {
    return { error: 'link' };
  }
  if (data.consent !== true) {
    return { error: 'consent' };
  }

  let clientSubmittedAt: string | null = null;
  if (typeof data.submittedAt === 'string' && data.submittedAt.trim()) {
    const parsed = new Date(data.submittedAt);
    if (!Number.isNaN(parsed.getTime())) {
      clientSubmittedAt = parsed.toISOString();
    }
  }

  return { track, fields, clientSubmittedAt };
}

const app = new Hono();

app.use(
  '*',
  cors({
    origin: '*',
    allowMethods: ['GET', 'POST', 'OPTIONS'],
    allowHeaders: ['Content-Type'],
    maxAge: 86400,
  })
);

app.get('/', async (c) => {
  await pool.query('SELECT 1');
  return c.json({ ok: true, service: 'origin-forms', database: 'connected' });
});

app.get('/health', async (c) => {
  await pool.query('SELECT 1');
  return c.json({ ok: true, service: 'origin-forms', database: 'connected' });
});

async function handleSubmit(c: any) {
  let rawBody = '';
  try {
    rawBody = await c.req.text();
  } catch {
    return c.json({ ok: false, error: 'invalid' });
  }

  if (!rawBody || rawBody.length > LIMITS.bodyChars) {
    return c.json({ ok: false, error: 'too_long' });
  }

  let data: Record<string, unknown>;
  try {
    const parsed = JSON.parse(rawBody);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return c.json({ ok: false, error: 'invalid' });
    }
    data = parsed as Record<string, unknown>;
  } catch {
    return c.json({ ok: false, error: 'invalid' });
  }

  // Honeypot field filled by automated bots — accept silently without storing
  if (typeof data.hp === 'string' && data.hp.trim() !== '') {
    return c.json({ ok: true });
  }

  const checked = validatePayload(data);
  if ('error' in checked) {
    return c.json({ ok: false, error: checked.error });
  }

  const { track, fields, clientSubmittedAt } = checked;
  const dedupHash = createHash('sha256')
    .update(JSON.stringify([track, fields]))
    .digest('hex');

  const existing = await pool.query(
    `SELECT id FROM submissions
     WHERE dedup_hash = $1 AND created_at > NOW() - INTERVAL '10 minutes'
     LIMIT 1`,
    [dedupHash]
  );
  if (existing.rowCount && existing.rowCount > 0) {
    return c.json({ ok: true, duplicate: true });
  }

  const emailRate = await pool.query<{ cnt: number }>(
    `SELECT COUNT(*)::int AS cnt FROM submissions
     WHERE LOWER(email) = LOWER($1) AND created_at > NOW() - INTERVAL '1 hour'`,
    [fields.email]
  );
  if ((emailRate.rows[0]?.cnt ?? 0) >= LIMITS.perEmailPerHour) {
    return c.json({ ok: false, error: 'busy' });
  }

  const globalRate = await pool.query<{ hour_cnt: number; day_cnt: number }>(
    `SELECT
       COUNT(*) FILTER (WHERE created_at > NOW() - INTERVAL '1 hour')::int AS hour_cnt,
       COUNT(*)::int AS day_cnt
     FROM submissions
     WHERE created_at > NOW() - INTERVAL '24 hours'`
  );
  const { hour_cnt = 0, day_cnt = 0 } = globalRate.rows[0] ?? {};
  if (hour_cnt >= LIMITS.rowsPerHour || day_cnt >= LIMITS.rowsPerDay) {
    return c.json({ ok: false, error: 'busy' });
  }

  const inserted = await pool.query<{ id: string }>(
    `INSERT INTO submissions (
       track, name, email, phone, org, city, role, availability, portfolio, notes,
       consent, dedup_hash, client_submitted_at
     ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, TRUE, $11, $12)
     RETURNING id::text`,
    [
      track,
      fields.name,
      fields.email,
      fields.phone || null,
      fields.org,
      fields.city,
      fields.role || null,
      fields.availability || null,
      fields.portfolio || null,
      fields.notes || null,
      dedupHash,
      clientSubmittedAt,
    ]
  );

  return c.json({ ok: true, id: inserted.rows[0]?.id });
}

app.post('/', handleSubmit);
app.post('/submit', handleSubmit);

export default app;
