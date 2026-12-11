/**
 * ORIGIN — Google Sheets CRM Webhook (Google Apps Script)
 * -------------------------------------------------------------------------
 * Receives live enquiries & intern applications from the ORIGIN website
 * and logs each submission cleanly into role-specific tabs:
 *   - "Schools"           (Principal / Faculty Coordinator pilot enquiries)
 *   - "Students"          (Student interest expressions)
 *   - "Mentors_Partners"  (Mentors, ecosystem collaborators & opportunity tips)
 *   - "Interns"           (Intern Hiring Page applications)
 *
 * Setup takes ~3 minutes. See GOOGLE_SHEETS_SETUP.md for exact steps.
 * After ANY change to this file, deploy a new version (same guide).
 */

// Shown by doGet, so you can check which version is deployed
const SCRIPT_VERSION = 2;

// Optional: set to true to receive an instant email alert on every submission
const SEND_EMAIL_ALERTS = true;
const ALERT_RECIPIENT = ''; // Leave blank to email the Sheet owner automatically

// Flood limits. The URL is public, so these stop anyone filling the sheet or
// using up the daily email quota. Raise them before a large sign-up event.
const LIMITS = {
  perEmailPerHour: 5,
  rowsPerHour: 60,
  rowsPerDay: 300,
  alertsPerDay: 40, // later entries are still saved, just not emailed
  duplicateWindowSeconds: 600, // an identical resend is accepted but not saved twice
  bodyChars: 20000,
};

// Keep in step with FIELD_LIMITS in src/hooks/useFormSubmit.js
const MAX_LENGTH = {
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

const TAB_MAP = {
  school: 'Schools',
  student: 'Students',
  contributor: 'Mentors_Partners',
  intern: 'Interns',
};

const ENQUIRY_FIELDS = {
  required: ['name', 'email', 'org', 'city'],
  optional: ['notes'],
};

const INTERN_FIELDS = {
  required: ['name', 'email', 'phone', 'org', 'city', 'role', 'availability', 'notes'],
  optional: ['portfolio'],
};

const STANDARD_HEADERS = [
  'Timestamp (IST)',
  'Track',
  'Full Name',
  'Email',
  'School / Organisation',
  'City',
  'Notes',
  'Consent Confirmed',
  'Status',
];

const INTERN_HEADERS = [
  'Timestamp (IST)',
  'Full Name',
  'Email',
  'Phone / WhatsApp',
  'College & Year',
  'City',
  'Intern Track',
  'Weekly Availability',
  'Portfolio / Resume Link',
  'Why ORIGIN & Work Sample',
  'Consent Confirmed',
  'Status',
];

function getOrCreateSheet_(ss, sheetName, headers) {
  let sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length)
      .setFontWeight('bold')
      .setBackground('#0A0A0A')
      .setFontColor('#FFFFFF');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function reply_(body) {
  return ContentService
    .createTextOutput(JSON.stringify(body))
    .setMimeType(ContentService.MimeType.JSON);
}

// The website turns these codes into messages, see src/hooks/useFormSubmit.js
function fail_(code) {
  return reply_({ ok: false, error: code });
}

// A leading apostrophe makes Sheets keep the value as plain text and hides the
// apostrophe. Without it "=...", "+...", "-..." and "@..." run as formulas,
// "+91..." is mangled and a leading zero in a phone number is dropped.
function asText_(value) {
  return value ? "'" + value : '';
}

function cleanText_(value, keepLines) {
  if (keepLines) {
    return value
      .replace(/\r\n?/g, '\n')
      .replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, '')
      .trim();
  }
  return value.replace(/[\u0000-\u001F\u007F\u2028\u2029]+/g, ' ').trim();
}

// Returns { error } or { trackKey, fields }
function validate_(data) {
  const trackKey = data.track;
  if (typeof trackKey !== 'string' || !Object.prototype.hasOwnProperty.call(TAB_MAP, trackKey)) {
    return { error: 'invalid' };
  }

  const spec = trackKey === 'intern' ? INTERN_FIELDS : ENQUIRY_FIELDS;
  const fields = {};
  const keys = spec.required.concat(spec.optional);

  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];
    const value = data[key] === undefined || data[key] === null ? '' : data[key];
    if (typeof value !== 'string') return { error: 'invalid' };
    const text = cleanText_(value, key === 'notes');
    if (text.length > MAX_LENGTH[key]) return { error: 'too_long' };
    if (!text && spec.required.indexOf(key) !== -1) return { error: 'missing' };
    fields[key] = text;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) return { error: 'email' };
  if (fields.portfolio && !/^https?:\/\/\S+$/i.test(fields.portfolio)) return { error: 'link' };
  if (data.consent !== true) return { error: 'consent' };

  return { trackKey: trackKey, fields: fields };
}

function digest_(text) {
  return Utilities.base64Encode(
    Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, text, Utilities.Charset.UTF_8)
  );
}

function buildRow_(trackKey, f, timestamp) {
  if (trackKey === 'intern') {
    return [
      timestamp,
      asText_(f.name),
      asText_(f.email),
      asText_(f.phone),
      asText_(f.org),
      asText_(f.city),
      asText_(f.role),
      asText_(f.availability),
      asText_(f.portfolio),
      asText_(f.notes),
      'Yes',
      'New',
    ];
  }
  return [
    timestamp,
    TAB_MAP[trackKey],
    asText_(f.name),
    asText_(f.email),
    asText_(f.org),
    asText_(f.city),
    asText_(f.notes),
    'Yes',
    'New',
  ];
}

// Checks the limits and appends the row. Locked so that parallel requests
// cannot slip past the counters. Returns { error } or what to do next.
function saveEntry_(trackKey, fields) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return { error: 'busy' };

  try {
    const cache = CacheService.getScriptCache();
    const duplicateKey = 'dup:' + digest_(JSON.stringify([trackKey, fields]));
    if (cache.get(duplicateKey)) return { duplicate: true };

    const emailKey = 'email:' + digest_(fields.email.toLowerCase());
    const emailCount = Number(cache.get(emailKey)) || 0;
    if (emailCount >= LIMITS.perEmailPerHour) return { error: 'busy' };

    const now = new Date();
    const hour = Utilities.formatDate(now, 'Asia/Kolkata', 'yyyy-MM-dd HH');
    const day = hour.slice(0, 10);
    const props = PropertiesService.getScriptProperties();
    let counts = JSON.parse(props.getProperty('counts') || '{}');
    if (counts.day !== day) counts = { day: day, rows: 0, alerts: 0, hour: '', hourRows: 0 };
    if (counts.hour !== hour) {
      counts.hour = hour;
      counts.hourRows = 0;
    }
    if (counts.rows >= LIMITS.rowsPerDay || counts.hourRows >= LIMITS.rowsPerHour) {
      return { error: 'busy' };
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = getOrCreateSheet_(
      ss,
      TAB_MAP[trackKey],
      trackKey === 'intern' ? INTERN_HEADERS : STANDARD_HEADERS
    );
    const timestamp = Utilities.formatDate(now, 'Asia/Kolkata', 'yyyy-MM-dd HH:mm:ss');
    sheet.appendRow(buildRow_(trackKey, fields, timestamp));
    SpreadsheetApp.flush();

    counts.rows += 1;
    counts.hourRows += 1;
    const alert = SEND_EMAIL_ALERTS && counts.alerts < LIMITS.alertsPerDay;
    if (alert) counts.alerts += 1;
    props.setProperty('counts', JSON.stringify(counts));
    cache.put(duplicateKey, '1', LIMITS.duplicateWindowSeconds);
    cache.put(emailKey, String(emailCount + 1), 3600);

    return {
      alert: alert,
      lastAlert: alert && counts.alerts === LIMITS.alertsPerDay,
      timestamp: timestamp,
      sheetUrl: ss.getUrl(),
    };
  } finally {
    lock.releaseLock();
  }
}

function sendAlert_(trackKey, f, saved) {
  const recipient = ALERT_RECIPIENT || Session.getEffectiveUser().getEmail();
  if (!recipient) return;

  const details = trackKey === 'intern'
    ? [
        'New Intern Application received via ORIGIN Hiring Page:',
        '',
        'Timestamp (IST): ' + saved.timestamp,
        'Name: ' + f.name,
        'Email: ' + f.email,
        'Phone / WhatsApp: ' + f.phone,
        'College & Year: ' + f.org,
        'City: ' + f.city,
        'Intern Track: ' + f.role,
        'Availability: ' + f.availability,
        'Portfolio / Resume: ' + (f.portfolio || '(none)'),
        'Notes: ' + f.notes,
      ]
    : [
        'New enquiry received via the ORIGIN website:',
        '',
        'Timestamp (IST): ' + saved.timestamp,
        'Track: ' + TAB_MAP[trackKey],
        'Name: ' + f.name,
        'Email: ' + f.email,
        'School / Organisation: ' + f.org,
        'City: ' + f.city,
        'Notes: ' + (f.notes || '(none)'),
        'Safeguarding & Privacy Acknowledged: Yes',
      ];

  details.push('', 'Sheet URL: ' + saved.sheetUrl);
  if (saved.lastAlert) {
    details.push('', 'Daily alert limit reached. Further entries today are saved in the Sheet without an email.');
  }

  MailApp.sendEmail({
    to: recipient,
    subject: '[ORIGIN Website] New ' + TAB_MAP[trackKey] + ' — ' + f.name,
    body: details.join('\n'),
  });
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '';
    if (raw.length > LIMITS.bodyChars) return fail_('too_long');

    let data;
    try {
      data = JSON.parse(raw);
    } catch (parseError) {
      return fail_('invalid');
    }
    if (!data || typeof data !== 'object' || Array.isArray(data)) return fail_('invalid');

    // Honeypot: people never see this field. Answer "not saved" rather than
    // faking success, in case a browser autofill ever fills it for a real person.
    if (data.hp) return fail_('rejected');

    const entry = validate_(data);
    if (entry.error) return fail_(entry.error);

    const saved = saveEntry_(entry.trackKey, entry.fields);
    if (saved.error) return fail_(saved.error);

    // The row is already saved, so a failed alert must not report failure
    if (saved.alert) {
      try {
        sendAlert_(entry.trackKey, entry.fields, saved);
      } catch (mailError) {
        console.error('Alert email failed: ' + mailError);
      }
    }

    return reply_({ ok: true, sheet: TAB_MAP[entry.trackKey] });
  } catch (err) {
    console.error(err);
    return fail_('server');
  }
}

function doGet() {
  return reply_({ status: 'ORIGIN CRM Webhook Active', version: SCRIPT_VERSION });
}
