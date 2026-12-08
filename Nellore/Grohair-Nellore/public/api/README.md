# Mail API — Hostinger Setup

One self-contained PHP endpoint powers both React form submissions:

- `POST /api/email.php` — used by both `src/pages/Appointment.jsx` and
  `src/pages/Contact.jsx` (the two forms share the same field set: name,
  phone, email (optional), treatment, date, time, message (optional)).

`email.php` holds its own config at the top (`$ADMIN_EMAIL`,
`$GOOGLE_SCRIPT_URL`) — there is no shared config file. On every valid
submission it both emails `$ADMIN_EMAIL` and forwards the data to a Google
Sheet via the Apps Script Web App at `$GOOGLE_SCRIPT_URL` (source in
`google-apps-script/appointment-sheet.gs`). The JSON response shape is
`{ success, mail_sent, sheet_sent, message }` — the frontend checks
`data.success`, not `data.ok`.

CORS is wide open (`Access-Control-Allow-Origin: *`) since there's no
origin allow-list in this version.

## Required setup before going live

1. **Email account** — In hPanel → Emails → Email Accounts, create a sending
   mailbox on the hosting domain, e.g. `no-reply@adgrohairgloskinnellore.com`
   (used as the `From` address). Without this, Hostinger's SPF will reject
   outgoing mail.
2. **Recipient inbox** — Confirm `$ADMIN_EMAIL` in `email.php` is reachable.
3. **DNS** — Make sure SPF (and ideally DKIM + DMARC) are configured on
   `adgrohairgloskinnellore.com` so Gmail and other providers do not flag
   the mail as spam. Hostinger sets SPF automatically for hosted domains.
4. **Google Sheet** — Deploy `google-apps-script/appointment-sheet.gs` as a
   Web App and put its `/exec` URL into `$GOOGLE_SCRIPT_URL`.

## Deployment

After running `npm run build`, the `dist/` folder will contain `api/`.
Upload `dist/*` to `public_html/` on Hostinger. The structure ends up as:

```
public_html/
  index.html
  assets/...
  api/
    email.php
```

The React app posts to `/api/email.php` using a relative URL, so no rebuild
is needed when domains change.

## Local testing

`email.php` is not tracked in this repo — it's managed directly on the
Hostinger server. `vite.config.js` proxies `/api/*` to the live production
site (`https://adgrohairgloskinnellore.com`), so `npm run dev` form
submissions hit production directly: real emails get sent and real rows get
written to the Google Sheet. Keep that in mind when testing locally.

## Test

```bash
curl -X POST https://adgrohairgloskinnellore.com/api/email.php \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","phone":"+91 98765 43210","date":"2026-09-20","time":"11:00","treatment":"Hair PRP"}'
```

Expected response: `{"success":true,...}`. Check the recipient inbox within
a minute.
