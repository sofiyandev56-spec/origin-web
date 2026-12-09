# Connecting ORIGIN Forms to Google Sheets (3-Minute Setup)

Every submission from **"Connect with Origin"** (`ORIGIN Club`, `Student`, and `Mentor / Partner`) logs automatically into your private Google Sheet and optionally sends you an instant email alert.

## Step 1 — Create Your Google Sheet
1. Go to [sheets.new](https://sheets.new) using your official ORIGIN / Founder Google account.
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
   - **Description:** `ORIGIN Website Live CRM v1`
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
4. Click **Deploy**, authorize permissions for your own Google account, and copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`).

## Step 4 — Connect to the Website
1. Copy `.env.example` to `.env` inside `origin-web/`.
2. Paste your Web App URL into `VITE_SHEETS_WEBHOOK_URL`:
   ```env
   VITE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_DEPLOY_ID/exec
   VITE_CONTACT_EMAIL=your-real-email@gmail.com
   VITE_FOUNDER_NAME=Gurkeerat
   ```
3. When deploying to **Vercel** or **Netlify**, add those same environment variables in **Project Settings → Environment Variables** and redeploy.

That's it — the script automatically creates four cleanly formatted tabs (`Schools`, `Students`, `Mentors_Partners`, and `Interns`) on the first submission!
