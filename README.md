# Abdullah & Sumeyya — Digital Walima Invitation

A fully responsive, self-contained interactive Walima invitation website built for **Abdullah & Sumeyya** (*Mr. & Mrs. Waqar Subedar — The Subedar Family*). Designed for mobile and desktop browsers with zero paid APIs, zero subscriptions, and one-click free deployment on **Vercel Hobby Free** or **Netlify**.

## Features Included
- **Interactive Watercolor Double-Door Reveal:** Sage-green silk ribbon bow, twin crystal chandeliers, smooth parting doors, and golden sunburst light flash.
- **Gold-Foil Walima Date Scratch Card:** Touch-and-mouse interactive scratch card for `04th January 2027 · 12:00 PM Onwards (IST)` plus a **Direct Dekhein (Reveal Date)** button underneath.
- **Live Countdown & Calendar Downloads:** Real-time countdown to the Walima with Google Calendar links and downloadable `.ics` files for both Nikah (`3rd January 2027, 11:30 AM Onwards`) and Walima (`04th January 2027, 12:00 PM Onwards`).
- **Serene Audio Player:** Vintage watercolor gramophone with built-in Web Audio API melody (no external audio subscriptions or paid hosting required).
- **Interactive Venue Maps & Directions:** Free Leaflet maps with Google Maps navigation links for both Nikah (*Labbaik Complex / Madina Masjid, Alibag*) and Walima (*At Post Mazgaon, Opposite Al Madina Mohammadi Masjid, Mazgaon*).
- **Official Card Preview & WhatsApp Sharing:** Fullscreen zoom, card download, and one-tap **Share on WhatsApp** (shares the official card image + concise invitation message).

## Project Structure
```text
abdullah-sumeyya-walima/
├── index.html             # Complete responsive website
├── favicon.svg            # Monogram browser icon (A ∞ S)
├── package.json           # Build & local preview scripts (zero external dependencies)
├── vercel.json            # Vercel Hobby Free deployment configuration
├── .env.example           # Optional local port config (no API keys required)
├── .gitignore
├── README.md
├── assets/
│   ├── cover_doors.jpg    # Watercolor double-door cover art
│   ├── hero_backdrop.jpg  # Watercolor draped curtain & chandelier backdrop
│   ├── ribbon_bow.png     # Transparent sage-green silk ribbon bow
│   ├── gramophone.png     # Transparent vintage brass gramophone
│   └── walima_card.jpg    # Official Walima invitation card
└── scripts/
    ├── build.mjs          # Production build & asset validation script
    └── dev.mjs            # Local preview server
```

## Local Setup & Testing (Optional)
Requires Node.js 18+ (no `npm install` packages needed):
```bash
npm run dev      # Preview locally at http://localhost:3000
npm run build    # Test production build -> outputs to dist/
```

## Deploy for Free on GitHub + Vercel Hobby Free
1. **Unzip** the downloaded archive on your computer.
2. Go to [GitHub](https://github.com/new) and create a new repository (e.g., `abdullah-sumeyya-walima`), Public or Private.
3. Click **"uploading an existing file"** on GitHub and drag-and-drop **all files and folders** from inside the unzipped `abdullah-sumeyya-walima` folder (`index.html`, `package.json`, `vercel.json`, `assets/`, `scripts/`, etc.), then click **Commit changes**.
4. Go to [Vercel](https://vercel.com/new), sign in with your free **GitHub** account, and click **Import** next to your `abdullah-sumeyya-walima` repository.
5. Leave the default settings as-is (Vercel automatically reads `vercel.json` and runs `npm run build` into `dist/`) and click **Deploy**.
6. Within ~20 seconds, Vercel gives you a permanent free HTTPS URL ending in `.vercel.app` that you can share directly on WhatsApp!

## Alternative: Instant Deploy on Netlify Drop (No GitHub Needed)
1. Unzip the archive on your computer.
2. Go to [Netlify Drop](https://app.netlify.com/drop) and drag-and-drop the unzipped `abdullah-sumeyya-walima` folder directly onto the page.
3. Netlify publishes it immediately with a free `.netlify.app` URL.
