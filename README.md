# Dubai Mall - Interactive Sales Deck

A cinematic, video-first interactive sales presentation built to pitch leasing, sponsorships, and event placements at The Dubai Mall. This project was created as an interactive sales deck combining the feel of luxury brand marketing, immersive destination storytelling, and Digideck-style interactivity.

## Tech Stack
- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** GSAP (ScrollTrigger) & Motion (Framer Motion)
- **Deployment:** Vercel (or equivalent)

## Features & Architecture
- **Interactive Navigation:** Non-linear storytelling via floating Navbar, with smooth scroll anchors to different deck sections.
- **Video-First:** Uses optimized autoplaying background videos to communicate scale and energy.
- **Performant:** Utilizes modern Next.js optimizations to lazy load assets and keep the UI responsive.
- **Responsive:** Crafted to shine on desktop and tablet environments.

## AI Integration
- **Concept Visualisation:** Used Midjourney for concept visuals and texture inspiration to define the luxury moodboard.
- **Video Enhancement:** Used Runway for enhancing stock assets and extrapolating cinematic motions for the background clips.
- **Code Assistance:** GitHub Copilot / LLM tools used for scaffolding animation logic and structure.

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open `http://localhost:3000` in your browser.

## Expanding the Codebase
The application is structured to easily create sub-modules:
- Copy `components/Retail.tsx` to craft specific `Leasing.tsx` sections.
- The `lib/data.ts` can be dynamically pulled from an external CMS like Sanity to keep the deck updated for different clients.
