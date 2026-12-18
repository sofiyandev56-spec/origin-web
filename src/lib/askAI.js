import { SITE_CONFIG } from '../config/siteConfig';

// IdeaBox's onAskAI(prompt, { history, signal }) -> Promise<{ reply, ideas }>.
// Calls the Neon function in functions/ideas/, which calls Groq server-side.
const ERRORS = {
  not_configured: 'The AI helper is not set up yet.',
  invalid_prompt: 'Please write a short question first.',
  busy: 'Too many requests right now. Try again in a bit.',
  ai_failed: 'The AI helper could not answer that. Try rephrasing.',
};

export default async function askAI(prompt, { history = [], signal } = {}) {
  const url = SITE_CONFIG.ideasAiUrl.trim();
  if (!url) throw new Error('The AI helper is coming soon.');

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt, history }),
    signal,
  });
  const reply = await res.json().catch(() => null);
  if (reply?.ok === true) {
    return {
      reply: typeof reply.reply === 'string' ? reply.reply : '',
      ideas: reply.ideas ?? [],
    };
  }
  throw new Error(ERRORS[reply?.error] || 'Could not reach the AI helper. Please try again.');
}
