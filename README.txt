═══════════════════════════════════════════════
  MealPlan AI — Progressive Web App
  Instructions for hosting on your phone
═══════════════════════════════════════════════

WHAT'S IN THIS FOLDER
─────────────────────
  index.html      — The main app
  manifest.json   — Makes it installable as a phone app
  sw.js           — Service worker (offline support)
  icons/          — App icons (home screen & splash)
  README.txt      — This file

HOW TO HOST IT (pick one option)
──────────────────────────────────

OPTION 1 — Netlify Drop (easiest, free, 2 minutes)
  1. Go to https://app.netlify.com/drop
  2. Drag the entire "mealplan-pwa" folder onto the page
  3. Netlify gives you a URL like https://your-app.netlify.app
  4. Open that URL on your phone
  5. Tap Share → "Add to Home Screen" (iPhone)
     OR tap the browser menu → "Install App" (Android)
  ✓ Done! It now works like a native app.

OPTION 2 — GitHub Pages (free, permanent)
  1. Create a free account at https://github.com
  2. Create a new repository (e.g. "mealplan-ai")
  3. Upload all files from this folder to the repo
  4. Go to Settings → Pages → Source: "main branch / root"
  5. Your app is live at https://yourusername.github.io/mealplan-ai
  6. Open on phone and install

OPTION 3 — Vercel (free, very fast)
  1. Go to https://vercel.com and sign up
  2. Click "Add New Project" → "Import" 
  3. Upload or link the folder
  4. Deploy — instant live URL

IMPORTANT NOTES
───────────────
• The app requires an internet connection to generate meal plans
  (it needs to talk to Claude AI). Once loaded, the UI works offline.
• On iPhone/iPad: the install banner will show automatically after
  3 seconds and guide you to add it to your home screen.
• On Android: Chrome will show an "Install App" prompt automatically.
• The API key is handled by the Claude.ai environment — if you host
  this outside Claude.ai, you will need to add your own Anthropic API
  key to the fetch() call in index.html.

NEED HELP?
──────────
The simplest option is Netlify Drop — no account needed,
just drag and drop. Takes about 2 minutes total.
═══════════════════════════════════════════════
