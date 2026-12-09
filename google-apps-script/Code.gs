/**
 * ORIGIN — Google Sheets CRM Webhook (Google Apps Script)
 * -------------------------------------------------------------------------
 * Receives live enquiries from the ORIGIN website RegistrationModal and logs
 * each submission cleanly into role-specific tabs:
 *   - "Schools"           (Principal / Faculty Coordinator pilot enquiries)
 *   - "Students"          (Student interest expressions)
 *   - "Mentors_Partners"  (Mentors, ecosystem collaborators & opportunity tips)
 *
 * Setup takes ~3 minutes. See GOOGLE_SHEETS_SETUP.md for exact steps.
 */

// Optional: set to true to receive an instant email alert on every submission
const SEND_EMAIL_ALERTS = true;
const ALERT_RECIPIENT = ''; // Leave blank to email the Sheet owner automatically

const TAB_MAP = {
  school: 'Schools',
  student: 'Students',
  contributor: 'Mentors_Partners',
};

const HEADERS = [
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

function getOrCreateSheet_(ss, sheetName) {
  let sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length)
      .setFontWeight('bold')
      .setBackground('#0A0A0A')
      .setFontColor('#FFFFFF');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const data = JSON.parse(raw);

    const trackKey = String(data.track || 'school').toLowerCase();
    const sheetName = TAB_MAP[trackKey] || 'Schools';

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = getOrCreateSheet_(ss, sheetName);

    const timestamp = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd HH:mm:ss');
    const row = [
      timestamp,
      sheetName,
      String(data.name || '').trim(),
      String(data.email || '').trim(),
      String(data.org || '').trim(),
      String(data.city || '').trim(),
      String(data.notes || '').trim(),
      data.consent ? 'Yes' : 'No',
      'New',
    ];

    sheet.appendRow(row);

    if (SEND_EMAIL_ALERTS) {
      const recipient = ALERT_RECIPIENT || Session.getEffectiveUser().getEmail();
      if (recipient) {
        MailApp.sendEmail({
          to: recipient,
          subject: '[ORIGIN Website] New ' + sheetName + ' Enquiry — ' + row[2],
          body: [
            'New enquiry received via the ORIGIN website:',
            '',
            'Timestamp (IST): ' + row[0],
            'Track: ' + row[1],
            'Name: ' + row[2],
            'Email: ' + row[3],
            'School / Organisation: ' + row[4],
            'City: ' + row[5],
            'Notes: ' + (row[6] || '(none)'),
            'Safeguarding & Privacy Acknowledged: ' + row[7],
            '',
            'Sheet URL: ' + ss.getUrl(),
          ].join('\n'),
        });
      }
    }

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, sheet: sheetName }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ORIGIN CRM Webhook Active' }))
    .setMimeType(ContentService.MimeType.JSON);
}
