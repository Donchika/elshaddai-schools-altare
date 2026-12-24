# Elshaddai Schools — Altare free hosting package

Public website for **Elshaddai Schools, Likke Iheaka** (motto: *Knowledge and good character*).
Nursery, Primary 1–6, JSS 1–3, SS 1–3. No crèche. Uniform: blue. Phone/WhatsApp: 0806 868 6217.

**Public pages only.** There is no admin area, no results checker, no fees or bank details,
no email address, and no database. The admission enquiry form stores nothing — it builds a
WhatsApp message on the visitor's phone and opens `wa.me/2348068686217`.

## What is inside

| File | Purpose |
| --- | --- |
| `server.js` | Zero-dependency Node.js server (built-in `http` only). Serves `public/`, adds security headers, answers `/health`. |
| `package.json` | `npm start` runs `node server.js`. No dependencies, so no install/build step and no paid add-ons. |
| `public/index.html` | The whole public site: hero photo slideshow, About, Classes, News, Gallery, Admissions, School fees, Contact. No external fonts or CDN. |
| `public/styles.css` | Deep green / cream / ochre-gold design matching the original school site, responsive, reduced-motion support. |
| `public/app.js` | Hero slideshow (4.5s crossfade, arrows/dots, pause on hover/focus/touch) and WhatsApp enquiry builder. |
| `public/images/` | Six school photos (hero, teacher-class, assembly, classroom, teacher, classroom-group), compressed for mobile. |

**Photos note:** the six images are the starter photos carried over from the original
school site (football/running starter images were deliberately excluded). They are
replaceable later — swap the files in `public/images/` (keep the same names, or update
the `<img>` paths/captions in `public/index.html`) with real school photos, then
redeploy. Captions are generic; do not present the starter photos as verified photos
of Elshaddai pupils.

The server listens on `process.env.PORT` (default `10000`), which is what Altare provides.
Health check: `GET /health` returns `{"status":"ok", ...}`.

## Run it locally (optional test)

```bash
cd elshaddai-altare
node server.js
# open http://localhost:10000  and  http://localhost:10000/health
```

No `npm install` is needed — there are no dependencies.

## Deploy on Altare (Always Free, $0)

Francis's Altare account is on **Always Free** with **1 app slot**, currently used by the
`fcee-altare-test` starter app. The school site must **replace/repurpose that slot** —
do not buy Bolts, a plan, or a paid region. Stop if any screen asks for payment.

Recommended route — GitHub:

1. Create a GitHub repository (for example `elshaddai-schools`) and push this folder's
   contents (`server.js`, `package.json`, `public/`, `README.md`) to it.
2. In the Altare console, open the existing test app and look for a source/GitHub
   reconnect or redeploy option; if Altare only allows one app, delete/replace the
   `fcee-altare-test` app **only after** confirming the school package is ready, then
   create the app again from the GitHub repo.
3. Settings: start command `node server.js` (or `npm start`), no build command,
   small allocation (for example 256 MiB memory / 25% CPU / 1 GiB disk) to stay
   comfortably inside the free pool.
4. Deploy, then open the Altare public URL and check: home page loads, phone link
   dials `+2348068686217`, WhatsApp button opens the right chat, enquiry form builds
   the message, and `/health` returns `ok`.
5. Keep the free `*.go.altare.global` subdomain. A custom `.com.ng` domain is optional,
   costs money at a registrar, and is Francis's separate decision — it is not needed
   for the site to work.

If Altare offers a zip/upload deploy instead of GitHub, upload `elshaddai-altare.zip`
(the same files, no `node_modules`) and use the same start command.

## Updating the website later

Edit the text in `public/index.html` (news, admissions wording, phone number) or swap
photos in `public/images/`, commit/push (or re-upload the zip), and redeploy on Altare.
There is no admin login yet — content changes go through the files. A database/admin
phase (news/gallery/enquiries editable without code, secure login, results/fees kept
private) is planned next, after this photo/design version is verified live; the
original Muse school space and its database remain untouched as backup.

## Facts used (do not invent more)

- Elshaddai Schools, Likke Iheaka; motto "Knowledge and good character".
- Phone 0806 868 6217 (`tel:+2348068686217`, WhatsApp `https://wa.me/2348068686217`).
- Nursery, Primary 1–6, JSS 1–3, SS 1–3; no crèche; uniform blue; admissions open.
- No email, fees, bank details, principal's name, or fuller address are published,
  because none were supplied/confirmed.
