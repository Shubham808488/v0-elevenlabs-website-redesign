```
███████╗██╗     ███████╗██╗   ██╗███████╗███╗   ██╗██╗      █████╗ ██████╗ ███████╗
██╔════╝██║     ██╔════╝██║   ██║██╔════╝████╗  ██║██║     ██╔══██╗██╔══██╗██╔════╝
█████╗  ██║     █████╗  ██║   ██║█████╗  ██╔██╗ ██║██║     ███████║██████╔╝███████╗
██╔══╝  ██║     ██╔══╝  ╚██╗ ██╔╝██╔══╝  ██║╚██╗██║██║     ██╔══██║██╔══██╗╚════██║
███████╗███████╗███████╗ ╚████╔╝ ███████╗██║ ╚████║███████╗██║  ██║██████╔╝███████║
╚══════╝╚══════╝╚══════╝  ╚═══╝  ╚══════╝╚═╝  ╚═══╝╚══════╝╚═╝  ╚═╝╚═════╝ ╚══════╝
                    ██████╗ ██████╗ ██╗   ██╗████████╗ █████╗ ██╗     
                    ██╔══██╗██╔══██╗██║   ██║╚══██╔══╝██╔══██╗██║     
                    ██████╔╝██████╔╝██║   ██║   ██║   ███████║██║     
                    ██╔══██╗██╔══██╗██║   ██║   ██║   ██╔══██║██║     
                    ██████╔╝██║  ██║╚██████╔╝   ██║   ██║  ██║███████╗
                    ╚═════╝ ╚═╝  ╚═╝ ╚═════╝    ╚═╝   ╚═╝  ╚═╝╚══════╝
```

<div align="center">

### NEUBRUTALISM EDITION

**A radical visual reimagination of ElevenLabs.io**

`[THICK BORDERS]` `[FLAT COLORS]` `[HARD SHADOWS]` `[VOICE AI]`

---

[View Demo](/) | [ElevenHack 2026](https://elevenlabs.io)

</div>

---

## THE CHALLENGE

> *"Clone a real website. Redesign it completely. Same product, different universe."*

We took ElevenLabs.io — a sleek, dark, glassmorphism masterpiece — and asked:

**What if it was designed in 2003 by someone who time-traveled from 2026?**

The answer: **Neubrutalism**.

---

## BEFORE → AFTER

| Original | This Project |
|----------|--------------|
| Dark backgrounds | Cream/off-white |
| Blur effects | Zero blur |
| Subtle gradients | Flat solid colors |
| Thin borders | **THICC** 3px borders |
| Soft shadows | Hard offset shadows |
| Elegant restraint | Bold maximalism |

---

## WHAT WE BUILT

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   ┌─────────────────┐    Per-section "LISTEN" buttons that     │
│   │  LISTEN  ▶      │    generate TTS narration of content     │
│   └─────────────────┘    using ElevenLabs API                   │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │  Type anything here...                                  │   │
│   │  ┌──────────┐ ┌──────────┐ ┌──────────┐                │   │
│   │  │  George  │ │  Rachel  │ │   Adam   │  ← Pick voice  │   │
│   │  └──────────┘ └──────────┘ └──────────┘                │   │
│   │                              [ GENERATE AUDIO ]         │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│   Live TTS Playground — type, select voice, hear it             │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   ┌────────────────────────────────────────────────────┐        │
│   │ ▶ ══════════════════════●══════════ 1:23 / 2:45    │        │
│   │   ▁▃▅▇▅▃▁▃▅▇▅▃▁▃▅▇▅▃▁  (waveform)                  │        │
│   └────────────────────────────────────────────────────┘        │
│                                                                 │
│   Global floating audio player with Web Audio waveform          │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   ┌──────────────┐                                              │
│   │ VIA FIRECRAWL│  Live blog data scraped in real-time        │
│   └──────────────┘                                              │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## TECH STACK

```javascript
const stack = {
  framework:    "Next.js 15 (App Router)",
  styling:      "Tailwind CSS v4",
  voiceAI:      "@elevenlabs/elevenlabs-js",
  scraping:     "Firecrawl API",
  audio:        "Web Audio API",
  typography:   "Space Grotesk",
  vibe:         "Neubrutalism"
};
```

---

## QUICK START

```bash
# Clone
git clone <repo-url>
cd elevenlabs-brutal

# Install
pnpm install

# Environment
echo "ELEVENLABS_API_KEY=your_key_here" > .env.local

# Run
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## PROJECT STRUCTURE

```
├── app/
│   ├── api/
│   │   ├── tts/            # ElevenLabs TTS proxy
│   │   └── scrape-blog/    # Firecrawl blog scraper
│   ├── globals.css         # Neubrutalism design tokens
│   ├── layout.tsx          # Space Grotesk + global player
│   └── page.tsx            # Main landing page
│
├── components/
│   ├── sections/
│   │   ├── navbar.tsx
│   │   ├── hero.tsx
│   │   ├── trusted-by.tsx
│   │   ├── platforms.tsx
│   │   ├── creative-features.tsx
│   │   ├── agents-features.tsx
│   │   ├── api-showcase.tsx     # Live TTS demo
│   │   ├── research-timeline.tsx
│   │   ├── safety.tsx
│   │   ├── blog-updates.tsx     # Firecrawl integration
│   │   └── footer.tsx
│   │
│   ├── audio-overview-player.tsx
│   ├── global-audio-player.tsx
│   └── waveform-visualizer.tsx
│
├── hooks/
│   └── use-audio-overview.ts    # TTS + caching logic
│
└── public/images/blog/          # AI-generated images
```

---

## THE NEUBRUTALISM DESIGN SYSTEM

```css
/* No blur. No gradients. No subtlety. */

--background:     #FAF7F2;   /* Cream */
--foreground:     #1A1A1A;   /* Near-black */
--primary:        #FF6B35;   /* Bold orange */
--secondary:      #F0EDE8;   /* Warm gray */
--accent:         #00CED1;   /* Electric teal */

--border:         3px solid #1A1A1A;
--shadow:         6px 6px 0px #1A1A1A;
--radius:         0px;       /* Sharp corners only */
```

---

## API ENDPOINTS

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/tts` | POST | Generate speech from text via ElevenLabs |
| `/api/scrape-blog` | GET | Fetch live blog posts via Firecrawl |

### TTS Request

```typescript
POST /api/tts
{
  "text": "Hello world",
  "voiceId": "JBFqnCBsd6RMkjVDRZzb"  // Optional
}

// Returns: audio/mpeg stream
```

---

## FEATURES CHECKLIST

- [x] Complete visual redesign (Neubrutalism)
- [x] Per-section TTS audio overviews
- [x] Live TTS playground with voice selection
- [x] Global floating audio player
- [x] Web Audio waveform visualization
- [x] Firecrawl blog scraping
- [x] AI-generated blog images
- [x] Client-side audio caching
- [x] Responsive design
- [x] Video-ready polish

---

## ENV VARIABLES

| Variable | Required | Description |
|----------|----------|-------------|
| `ELEVENLABS_API_KEY` | Yes | Your ElevenLabs API key |

---

## CREDITS

Built for **ElevenHack 2026**

- Voice AI: [ElevenLabs](https://elevenlabs.io)
- Scraping: [Firecrawl](https://firecrawl.dev)
- Framework: [Next.js](https://nextjs.org)
- Styling: [Tailwind CSS](https://tailwindcss.com)
- Deployment: [Vercel](https://vercel.com)

---

<div align="center">

```
╔══════════════════════════════════════════════════════════════╗
║                                                              ║
║   "Same product. Different universe. All voice."            ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝
```

**Made with THICK BORDERS and LOUD OPINIONS**

</div>
