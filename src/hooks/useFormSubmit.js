import { useRef, useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

// Sends a form to the Apps Script web app (google-apps-script/Code.gs) and
// reports success only when the script itself answers { ok: true }.

const TIMEOUT_MS = 30000;

// Keep in step with MAX_LENGTH in google-apps-script/Code.gs
export const FIELD_LIMITS = {
  name: 100,
  email: 254,
  phone: 30,
  org: 200,
  city: 100,
  portfolio: 500,
  notes: 3000,
};

// The request may or may not have arrived. A resend is safe: the script does
// not save an identical entry twice within ten minutes.
const NOT_CONFIRMED =
  'We could not confirm that this was saved. Check your connection and try again, or send it by email below.';

const NOT_SAVED = 'This was not saved. Please try again, or send it by email below.';

const REJECTED = {
  missing: 'Please fill in every required field, then try again.',
  email: 'Please check your email address, then try again.',
  link: 'Please use a link starting with http:// or https://, or leave it empty.',
  too_long: 'One of your answers is too long. Please shorten it and try again.',
  consent: 'Please tick the acknowledgement box, then try again.',
  busy: 'The form is receiving too many entries right now. Please try later, or send it by email below.',
};

/** Resolves to '' on success, otherwise to the message to show. */
async function send(url, payload) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    // text/plain keeps this a "simple" request: Apps Script cannot answer a CORS preflight
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    if (!response.ok) return NOT_CONFIRMED;
    const reply = await response.json();
    if (reply?.ok === true) return '';
    if (reply?.ok === false) return REJECTED[reply.error] || NOT_SAVED;
    return NOT_CONFIRMED;
  } catch {
    return NOT_CONFIRMED; // offline, blocked, timed out, or a reply that is not JSON
  } finally {
    clearTimeout(timer);
  }
}

// Stable ref callback: moves focus (and the view) to a result once, when it appears
export const focusOnMount = (node) => node?.focus();

const IDLE = { status: 'idle', errorMsg: '' };

/** status: idle | submitting | synced | mailto_ready | error */
export default function useFormSubmit() {
  const [state, setState] = useState(IDLE);
  const inFlight = useRef(false); // set at once, so a double click cannot send twice

  const submit = async (payload) => {
    if (inFlight.current) return;

    const url = SITE_CONFIG.sheetsWebhookUrl.trim();
    if (!url) {
      // Honest fallback when the Google Sheets webhook isn't configured yet
      setState({ status: 'mailto_ready', errorMsg: '' });
      return;
    }

    inFlight.current = true;
    setState({ status: 'submitting', errorMsg: '' });
    const errorMsg = await send(url, payload);
    inFlight.current = false;
    setState({ status: errorMsg ? 'error' : 'synced', errorMsg });
  };

  // Ignored while a request is on its way
  const reset = () => {
    if (!inFlight.current) setState(IDLE);
  };

  return { ...state, submit, reset };
}
