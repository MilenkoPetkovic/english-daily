# English Daily — English practice for Serbian speakers (B1 → B2)

A Progressive Web App (PWA): a website that installs on the iPhone home screen,
opens full-screen like a normal app, and works offline.

## Files
| File | What it is |
|---|---|
| index.html | The whole app (screens, logic, styles) |
| data.js | All learning content: words, quizzes, translations, lessons. Edit to add more. |
| manifest.json, sw.js | Make it installable and offline-capable |
| icon-*.png, apple-touch-icon.png | Home-screen icons |

## Host it free on GitHub Pages (recommended)
1. Create a free account at github.com.
2. New repository → name it e.g. `english-daily` → Public → Create.
3. "Add file" → "Upload files" → drag in ALL files from this folder → Commit.
4. Settings → Pages → Source: "Deploy from a branch", Branch: `main`, folder `/ (root)` → Save.
5. After ~1 minute the app is live at `https://<your-username>.github.io/english-daily/`.

Alternatives (also free, also HTTPS):
- **Netlify** — app.netlify.com/drop: drag the folder onto the page, then claim the site with a free account.
- **Cloudflare Pages** — dash.cloudflare.com → Workers & Pages → Create → Pages → Upload assets.

## Install on the iPhone 15 Pro Max
1. Open the link in **Safari** (must be Safari).
2. Tap the **Share** button → **Add to Home Screen** → Add.
3. Open it from the home-screen icon. It runs full-screen and works offline after the first open.

## Good to know
- Progress is stored on the phone. Use Self-learning → Progress and backup → "Copy backup code"
  now and then and keep it in Notes; paste it to restore on a new phone.
- Audio uses the iPhone's built-in voices. For nicer voices: Settings → Accessibility →
  Spoken Content → Voices → English → download an "Enhanced" voice. Turn silent mode off to hear audio.
- Updating content: edit data.js, bump `VERSION` in sw.js, upload again.
