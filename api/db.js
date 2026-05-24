const REDIS_URL = process.env.UPSTASH_REDIS_REST_URL;
const REDIS_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN;
const REDIS_KEY = 'klubnichka_db_v1';

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

async function redisCommand(command) {
  if (!REDIS_URL || !REDIS_TOKEN) {
    throw new Error('Missing UPSTASH_REDIS_REST_URL or UPSTASH_REDIS_REST_TOKEN');
  }

  const response = await fetch(REDIS_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${REDIS_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(command),
  });

  const text = await response.text();
  let data = null;
  try {
    data = JSON.parse(text);
  } catch {
    data = { raw: text };
  }

  if (!response.ok) {
    throw new Error(data?.error || data?.message || `Redis request failed (${response.status})`);
  }

  return data;
}

export async function GET() {
  try {
    const data = await redisCommand(['GET', REDIS_KEY]);
    const raw = data?.result;

    if (!raw) {
      return json({ ok: true, db: null });
    }

    const db = typeof raw === 'string' ? JSON.parse(raw) : raw;
    return json({ ok: true, db });
  } catch (error) {
    return json({ ok: false, error: error.message }, 500);
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const db = body?.db;

    if (!db || typeof db !== 'object') {
      return json({ ok: false, error: 'Request body must include db object' }, 400);
    }

    const payload = JSON.stringify(db);
    const data = await redisCommand(['SET', REDIS_KEY, payload]);
    return json({ ok: true, result: data?.result ?? 'OK' });
  } catch (error) {
    return json({ ok: false, error: error.message }, 500);
  }
}
