import { SYSTEM_PROMPT } from '../../data/assistant-context';

export const runtime = 'nodejs';
export const maxDuration = 30;

const MAX_MESSAGES = 12;
const MAX_MESSAGE_CHARS = 2000;
const RATE_LIMIT_REQUESTS = 20;
const RATE_LIMIT_WINDOW_MS = 60 * 1000;

const ACTIONS = {
  about: { type: 'navigate', target: 'about', label: 'About Gotam', href: '/#about' },
  skills: { type: 'navigate', target: 'skills', label: 'Explore skills', href: '/#skills' },
  experience: {
    type: 'navigate',
    target: 'experience',
    label: 'View experience',
    href: '/#experience',
  },
  education: {
    type: 'navigate',
    target: 'education',
    label: 'See education',
    href: '/#education',
  },
  projects: { type: 'navigate', target: 'projects', label: 'Open projects', href: '/projects' },
  contact: { type: 'navigate', target: 'contact', label: 'Contact Gotam', href: '/#contact' },
  resume: {
    type: 'navigate',
    target: 'resume',
    label: 'Download CV',
    href: '/resume.pdf',
    external: true,
  },
  github: {
    type: 'navigate',
    target: 'github',
    label: 'GitHub',
    href: 'https://github.com/Gotam-Dulhani',
    external: true,
  },
  linkedin: {
    type: 'navigate',
    target: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/gotam-dulhani-47b35b289',
    external: true,
  },
  email: {
    type: 'navigate',
    target: 'email',
    label: 'Email Gotam',
    href: 'mailto:gotamdulhani272@gmail.com',
    external: true,
  },
};

const rateLimitBuckets = new Map();

function jsonResponse(body, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders,
    },
  });
}

function getClientIp(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return request.headers.get('x-real-ip') || 'local';
}

function isRateLimited(ip) {
  const now = Date.now();
  const existing = rateLimitBuckets.get(ip);

  if (!existing || now > existing.resetAt) {
    rateLimitBuckets.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (existing.count >= RATE_LIMIT_REQUESTS) return true;

  existing.count += 1;
  return false;
}

function pruneRateLimitBuckets() {
  if (rateLimitBuckets.size < 1000) return;
  const now = Date.now();
  for (const [ip, bucket] of rateLimitBuckets) {
    if (now > bucket.resetAt) rateLimitBuckets.delete(ip);
  }
}

function normalizeMessages(input) {
  if (!Array.isArray(input)) return [];

  const messages = input
    .filter(
      (message) =>
        message &&
        (message.role === 'user' || message.role === 'assistant') &&
        typeof message.content === 'string'
    )
    .map((message) => ({
      role: message.role,
      content: message.content.trim().slice(0, MAX_MESSAGE_CHARS),
    }))
    .filter((message) => message.content.length > 0);

  while (messages.length > 0 && messages[0].role === 'assistant') {
    messages.shift();
  }

  return messages.slice(-MAX_MESSAGES);
}

function sanitizeActions(input) {
  const candidates = Array.isArray(input)
    ? input
    : typeof input === 'string'
      ? [input]
      : input && typeof input.target === 'string'
        ? [input]
        : [];

  const actions = [];
  const seen = new Set();

  for (const candidate of candidates) {
    const target =
      typeof candidate === 'string'
        ? candidate
        : candidate && typeof candidate.target === 'string'
          ? candidate.target
          : '';

    if (!target || seen.has(target) || !Object.hasOwn(ACTIONS, target)) continue;

    seen.add(target);
    actions.push(ACTIONS[target]);
    if (actions.length === 2) break;
  }

  return actions;
}

function extractText(data) {
  const parts = data?.candidates?.[0]?.content?.parts;
  if (!Array.isArray(parts)) return '';

  return parts
    .filter((part) => part && typeof part.text === 'string' && !part.thought)
    .map((part) => part.text)
    .join('')
    .trim();
}

function parseAssistantText(text) {
  const cleaned = text
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  let payload = null;

  try {
    payload = JSON.parse(cleaned);
  } catch {
    const start = cleaned.indexOf('{');
    const end = cleaned.lastIndexOf('}');
    if (start >= 0 && end > start) {
      try {
        payload = JSON.parse(cleaned.slice(start, end + 1));
      } catch {
        payload = null;
      }
    }
  }

  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return { reply: cleaned, actions: [] };
  }

  const reply =
    typeof payload.reply === 'string' && payload.reply.trim()
      ? payload.reply.trim().slice(0, 2400)
      : cleaned.startsWith('{')
        ? ''
        : cleaned;

  return {
    reply,
    actions: sanitizeActions(payload.actions ?? payload.action),
  };
}

export async function POST(request) {
  try {
    pruneRateLimitBuckets();

    const ip = getClientIp(request);
    if (isRateLimited(ip)) {
      return jsonResponse(
        {
          error:
            'The assistant is receiving too many requests right now. Please try again in a minute or email Gotam directly.',
          code: 'rate_limited',
        },
        429,
        { 'Retry-After': '60' }
      );
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return jsonResponse({ error: 'Invalid request body.', code: 'bad_request' }, 400);
    }

    const messages = normalizeMessages(body?.messages);
    if (messages.length === 0 || messages[messages.length - 1].role !== 'user') {
      return jsonResponse(
        { error: 'Please send a message before asking the assistant.', code: 'bad_request' },
        400
      );
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      console.error('[portfolio-chat] GEMINI_API_KEY is missing.');
      return jsonResponse(
        {
          error: 'The portfolio assistant is not connected yet.',
          code: 'not_configured',
        },
        503
      );
    }

    const configuredModel = (process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite').trim();
    const model = /^[a-zA-Z0-9._-]+$/.test(configuredModel)
      ? configuredModel
      : 'gemini-3.5-flash-lite';

    const payload = {
      systemInstruction: {
        parts: [{ text: SYSTEM_PROMPT }],
      },
      contents: messages.map((message) => ({
        role: message.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: message.content }],
      })),
      generationConfig: {
        temperature: 0.55,
        topP: 0.9,
        maxOutputTokens: 600,
        candidateCount: 1,
        responseMimeType: 'application/json',
      },
    };

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 25000);

    let geminiResponse;
    try {
      geminiResponse = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
          model
        )}:generateContent`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': apiKey,
          },
          body: JSON.stringify(payload),
          cache: 'no-store',
          signal: controller.signal,
        }
      );
    } finally {
      clearTimeout(timeout);
    }

    if (!geminiResponse.ok) {
      const errorText = await geminiResponse.text().catch(() => '');
      console.error(
        `[portfolio-chat] Gemini request failed (${geminiResponse.status}):`,
        errorText.slice(0, 1200)
      );

      if (geminiResponse.status === 429) {
        return jsonResponse(
          {
            error:
              'The assistant is receiving too many requests right now. Please try again in a minute or email Gotam directly.',
            code: 'rate_limited',
          },
          429,
          { 'Retry-After': '60' }
        );
      }

      return jsonResponse(
        {
          error:
            'The assistant is offline right now. Please email Gotam directly at gotamdulhani272@gmail.com.',
          code: 'upstream_error',
        },
        502
      );
    }

    const data = await geminiResponse.json().catch(() => null);
    const text = extractText(data);

    if (!text) {
      const blocked = data?.promptFeedback?.blockReason || data?.candidates?.[0]?.finishReason;
      console.error('[portfolio-chat] Empty Gemini response.', blocked || 'unknown reason');
      return jsonResponse(
        {
          error:
            'I could not answer that one. Please try rephrasing, or email Gotam directly at gotamdulhani272@gmail.com.',
          code: 'empty_response',
        },
        502
      );
    }

    const parsed = parseAssistantText(text);
    const reply =
      parsed.reply ||
      'I could not generate a response. Please try again, or email Gotam directly at gotamdulhani272@gmail.com.';

    return jsonResponse({ reply, actions: parsed.actions });
  } catch (error) {
    const isAbort = error?.name === 'AbortError';
    console.error('[portfolio-chat] Unexpected error:', error);

    return jsonResponse(
      {
        error: isAbort
          ? 'The assistant took too long to respond. Please try again or email Gotam directly.'
          : 'Something went wrong while contacting the assistant. Please email Gotam directly.',
        code: isAbort ? 'timeout' : 'server_error',
      },
      isAbort ? 504 : 500
    );
  }
}
