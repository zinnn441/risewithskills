# RiseWithSkills by Fatima — Landing Page

A free, static landing page: screening gate → 3 video steps → early lead
form → success stories, founder, packages, FAQ → final enrollment form.

Everything you'll want to edit day-to-day lives in **`config.js`**. You
should not need to touch `index.html`, `style.css`, or `script.js`.

---

## 1. Put this on GitHub Pages (free hosting)

1. Create a free GitHub account if you don't have one.
2. Create a new repository (e.g. `risewithskills`), and make sure "Public" is selected.
3. Upload all the files in this folder (`index.html`, `style.css`, `script.js`,
   `config.js`, `apps-script/`, this `README.md`) — use the "Add file → Upload
   files" button, no command line needed.
4. Go to the repository's **Settings → Pages**. Under "Branch," choose `main`
   and folder `/ (root)`, then Save.
5. After a minute, GitHub will show you a live URL like:
   `https://your-username.github.io/risewithskills/`
   That's your live landing page — put this link in your Instagram bio and ads.

Only you have write access to this repository (whoever owns the GitHub
account), so this stays sole-admin by default. Don't add collaborators
unless you intend to give them editing rights.

---

## 2. Connect Form 1 (early lead capture: Name, Email, WhatsApp, Country)

1. Go to [forms.google.com](https://forms.google.com) and create a new form
   titled e.g. "RiseWithSkills — Save my spot".
2. Add exactly 4 short-answer questions, in this order:
   Name, Email, WhatsApp Number, Country.
3. Click **Send** → the link icon → copy the form's live link, open it in a
   new tab.
4. Right-click anywhere on the live form → **Inspect**, and search (Ctrl/Cmd+F
   in the inspector) for `entry.` — each question has its own
   `entry.XXXXXXXXX` ID. (If this feels fiddly, the simplest alternative is
   to fill the form once with test answers, submit it, and look at the
   confirmation page URL, or just ask anyone comfortable with dev tools to
   grab the 4 entry IDs for you — it's a 2-minute, one-time task.)
5. Open `config.js`, find `form1`, and paste in:
   - `actionUrl`: same as the form's link, but replace `/viewform` with
     `/formResponse` at the end.
   - Each `entry.REPLACE_ME_X` with the real entry ID for that question.
6. In the form's **Responses** tab, click the green Sheets icon to create a
   response spreadsheet, then click the bell/notification icon and turn on
   **"Get email notifications for new responses."** That's Form 1's email
   alert — no code needed.

## 3. Connect Form 2 (final enrollment form)

Same process as Form 1, but with 7 short-answer questions in this order:
Name, Gender, Package, Country, State, City, Profession.
Update the `form2` section of `config.js` the same way.

## 4. Set up the WhatsApp alert for Form 2

Open `apps-script/whatsapp-notify.gs` — full step-by-step instructions are
written at the top of that file. In short: you activate a free WhatsApp bot
called CallMeBot on your own phone, paste this script into your Form 2
spreadsheet's Apps Script editor, fill in your own number and API key, and
set it to run automatically whenever Form 2 gets a new response.

## 5. Add your videos

Upload your 3 videos to YouTube as **Unlisted** (Settings → Visibility →
Unlisted when uploading). Copy the ID from each video's URL — the part after
`v=`. In `config.js`, paste each ID into `videos[0].youtubeId`,
`videos[1].youtubeId`, `videos[2].youtubeId`.

---

## Editing content later

Everything below lives in `config.js` with comments explaining each part:

- **Video hook text & takeaway bullets** — `videos`
- **Testimonials** — `testimonials`
- **Founder bio & achievements** — `founder`
- **Packages & their course lists** — `packages`
- **FAQ answers (and the chatbot's answers — same list)** — `faq`
- **Legitimacy badges shown in the footer/FAQ** — `badges`
- **Screening gate questions** — `screening`

Save the file, re-upload it to GitHub (or use GitHub's built-in "Edit"
pencil icon on the file directly in your browser), and the live site
updates within a minute — no rebuild step required.

---

## Notes on how things work

- **No paid tools**: hosting (GitHub Pages), forms (Google Forms/Sheets),
  and WhatsApp alerts (CallMeBot) are all free tiers with no card required.
- **FAQ chatbot**: the sticky "?" button answers only from the `faq` list
  in `config.js`, matched by keyword — it's a simple, transparent, free
  script, not a connected AI service, and stays scoped to legitimacy,
  packages, and language as requested.
- **Sole access**: only whoever holds the GitHub account, the two Google
  Forms, and the CallMeBot WhatsApp activation can see or change anything —
  there's no shared login or third party in the loop.
