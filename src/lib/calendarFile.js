// Builds and downloads a one-day, all-day calendar file (RFC 5545) for a listing deadline.

// Text values escape backslash, semicolon, comma and line breaks
const escapeText = (value) =>
  value.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');

// Content lines are at most 75 bytes; longer ones continue after CRLF and a space
function fold(line) {
  const encoder = new TextEncoder();
  let out = '';
  let bytes = 0;
  for (const char of line) {
    const size = encoder.encode(char).length;
    if (bytes + size > 75) {
      out += '\r\n ';
      bytes = 1;
    }
    out += char;
    bytes += size;
  }
  return out;
}

const compact = (date) => date.toISOString().slice(0, 10).replace(/-/g, '');

/** `date` is an ISO day such as '2027-01-14'; the event covers that whole day. */
export function deadlineCalendar({ uid, date, title, description, url, now = new Date() }) {
  const [y, m, d] = date.split('-').map(Number);
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//ORIGIN//Opportunity board//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${uid}-${date}@origin-opportunities`,
    `DTSTAMP:${now.toISOString().slice(0, 19).replace(/[-:]/g, '')}Z`,
    `DTSTART;VALUE=DATE:${compact(new Date(Date.UTC(y, m - 1, d)))}`,
    // The end date is exclusive: the following day
    `DTEND;VALUE=DATE:${compact(new Date(Date.UTC(y, m - 1, d + 1)))}`,
    `SUMMARY:${escapeText(title)}`,
    `DESCRIPTION:${escapeText(description)}`,
    `URL:${url}`,
    'TRANSP:TRANSPARENT',
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return lines.map(fold).join('\r\n') + '\r\n';
}

export function downloadCalendar(filename, text) {
  const href = URL.createObjectURL(new Blob([text], { type: 'text/calendar;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = href;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  // Revoke later: some browsers read the file after the click returns
  setTimeout(() => URL.revokeObjectURL(href), 10000);
}
