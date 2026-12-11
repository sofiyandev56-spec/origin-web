# Connecting ORIGIN Forms to Google Sheets (3-Minute Setup)

Every submission from **"Connect with Origin"** (`ORIGIN Club`, `Student`, and `Mentor / Partner`) and from the **intern hiring page** logs into your private Google Sheet and optionally sends you an email alert.

> **Already deployed an older script?** Editing or pasting code does not change the live web app. Follow [Updating an already deployed script](#updating-an-already-deployed-script).

## Step 1 — Create Your Google Sheet
1. Sign in to Google as **[REDACTED_EMAIL]** (the account ORIGIN chose for form responses), then go to [sheets.new](https://sheets.new). The Sheet, the script and the alert emails all belong to this account.
2. Name the spreadsheet: **`ORIGIN — Live Enquiries CRM`**.

## Step 2 — Paste the Apps Script
1. In the top menu, click **Extensions → Apps Script**.
2. Delete any default `function myFunction() {}` code.
3. Copy and paste the full contents of [`google-apps-script/Code.gs`](./google-apps-script/Code.gs).
4. Click **Save** (`Ctrl + S`).

## Step 3 — Deploy as a Web App
1. Click **Deploy → New deployment** (top right).
2. Click the gear icon next to **Select type** → choose **Web app**.
3. Set:
   - **Description:** `ORIGIN Website Live CRM`
   - **Execute as:** `Me`
   - **Who has access:** `Anyone` (with any other choice the website cannot read the reply and every submission shows an error)
4. Click **Deploy**, authorize permissions for [REDACTED_EMAIL], and copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`).
5. Open that URL in a private browser window. It should show `{"status":"ORIGIN CRM Webhook Active","version":2}` without asking you to sign in.

## Step 4 — Connect to the Website
1. Copy `.env.example` to `.env` in the project folder.
2. Paste your Web App URL into `VITE_SHEETS_WEBHOOK_URL`:
   ```env
   VITE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_DEPLOY_ID/exec
   VITE_CONTACT_EMAIL=contact.originclub@gmail.com
   VITE_FOUNDER_NAME=Gurkeerat
   ```
3. When deploying to **Vercel** or **Netlify**, add those same environment variables in **Project Settings → Environment Variables** and redeploy.

The script creates the four tabs (`Schools`, `Students`, `Mentors_Partners`, and `Interns`) on the first submission to each.

## Step 5 — Test on the Live Site
Do this once after setup and after every script change.

1. Send one entry through each of the four forms. The site must show the success screen and the row must be in the right tab.
2. In the intern form use a phone number starting `+91`, and put `=1+1` in the notes. Both cells must show exactly what you typed, with no leading apostrophe and no calculated result.
3. Check that the alert email arrived.
4. Delete the test rows.

## Updating an already deployed script
1. Open the Sheet, then **Extensions → Apps Script**.
2. Replace all the code with the current [`google-apps-script/Code.gs`](./google-apps-script/Code.gs) and click **Save**. Re-enter your `ALERT_RECIPIENT` if you had set one.
3. Click **Deploy → Manage deployments**, select the existing web app, click the pencil icon, choose **Version: New version**, then **Deploy**. This keeps the same URL, so the website needs no change.
4. Open the web app URL to confirm it shows `"version":2` (Step 3, point 5), then run the tests in Step 5.

Avoid **New deployment** for updates: it creates a different URL and the old script stays live at the old one.

## What the script refuses
It saves nothing, and the site tells the visitor, when a required field or the consent tick is missing, the email or portfolio link is malformed, or an answer is too long.

The web app URL is public, so it also limits floods. The numbers are in `LIMITS` at the top of `Code.gs`:

| Limit | Default |
|---|---|
| Entries from one email address | 5 per hour |
| Entries in total | 60 per hour, 300 per day |
| Alert emails | 40 per day (entries are still saved after that) |
| Identical resend within 10 minutes | Reported as success, saved once |

**Before a school workshop or a big announcement**, raise `rowsPerHour` and `rowsPerDay`, then deploy a new version. Visitors over the limit are told to try later or send an email.

These limits and the hidden spam-trap field stop casual spam, not a determined attacker, who could use up the total and block real entries for the rest of the hour or day. If that happens, a CAPTCHA is the next step.
