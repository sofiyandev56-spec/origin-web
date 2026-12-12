import { useEffect, useState } from 'react';

// Keeps what someone typed if they close a form or reload the page. The draft lives
// in sessionStorage only (this browser tab) and is never sent from here. The
// acknowledgement tick (`consent`) is never stored: it must be given each time.

// Storage can be blocked or full; the form then works as it did without drafts
function read(key, initial) {
  try {
    const stored = JSON.parse(window.sessionStorage.getItem(key)) || {};
    const draft = { ...initial };
    Object.keys(initial).forEach((field) => {
      if (field !== 'consent' && typeof stored[field] === 'string') draft[field] = stored[field];
    });
    return draft;
  } catch {
    return initial;
  }
}

function write(key, value) {
  try {
    if (value) window.sessionStorage.setItem(key, JSON.stringify(value));
    else window.sessionStorage.removeItem(key);
  } catch {
    // Nothing to do: the draft is a convenience
  }
}

/**
 * Form state that survives a reload. Pass `saved: true` once the entry is confirmed
 * saved, which drops the draft while the thank-you message still shows the values.
 * Returns [form, setForm, clear, dirty].
 */
export default function useDraft(key, initial, { saved }) {
  const [form, setForm] = useState(() => read(key, initial));
  const dirty = Object.keys(initial).some((field) => form[field] !== initial[field]);

  useEffect(() => {
    const { consent, ...fields } = form;
    write(key, dirty && !saved ? fields : null);
  }, [key, form, dirty, saved]);

  const clear = () => setForm(initial);

  return [form, setForm, clear, dirty];
}
