import React from 'react';

// Spam trap: off screen and out of the tab order, so only bots fill it in.
// Read by name from the submitted form; Code.gs refuses a non-empty value.
export const HONEYPOT_NAME = 'origin_hp';

export default function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
      <input type="text" name={HONEYPOT_NAME} tabIndex={-1} autoComplete="off" defaultValue="" />
    </div>
  );
}
