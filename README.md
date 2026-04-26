# Dubai Mall - Interactive Sales Deck

Live Deployment: [https://dubai-mall-pitch-deck.vercel.app](https://dubai-mall-pitch-deck.vercel.app)

A cinematic, video-first interactive sales presentation built to pitch leasing, sponsorships, and event placements at The Dubai Mall. Designed to replace static PDFs, this tool combines the high-end feel of luxury brand marketing with the seamless interactivity of modern web applications.

## Tech Stack
- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** GSAP (ScrollTrigger) & Framer Motion
- **Deployment:** Vercel

## Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Ajithpal2007/dubai-mall-pitch-deck.git
   cd dubai-mall-pitch-deck
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **View locally:** Open `http://localhost:3000` in your browser.

## Design Decisions

- **Luxury UI & Aesthetics:** Moved away from generic corporate layouts to a dark-mode, glassmorphic aesthetic heavily inspired by high-end fashion and tech brands (Apple, Hermès). Custom typography, subtle gold gradients (`--color-gold`), and custom scrollbars were implemented to make the tool feel like a premium digital experience rather than a slide deck.
- **Non-Linear Navigation:** Built a full-screen, motion-animated overlay menu instead of a standard fixed header. This allows salespeople and clients to seamlessly jump to the sections they care about most, fulfilling the requirement for a truly non-linear journey.
- **Video-First Storytelling:** Implemented a continuous, slow cinematic zoom on the Hero video to immediately convey scale and energy. Videos are used as ambient storytelling backgrounds throughout the sections, mixed with dark gradient overlays to ensure text legibility.
- **Expandable Architecture (Phase 2):** Engineered the `/events` route as a fully functional sub-module. The architecture uses a shared `lib/data.ts` and global `layout.tsx` to prove the codebase can infinitely scale to include Leasing Paths, Venue-Specific modules, and Sponsorship tiers without rewriting the core layout.

## AI Tools Used
- **Cursor IDE / LLM Agents:** Used heavily for rapid architectural scaffolding, refactoring standard CSS to Tailwind v4, and generating the complex GSAP ScrollTrigger animation logic.
- **Copywriting:** Utilized AI to refine the sales copy, ensuring a confident, high-energy tone throughout the deck.
- **Visuals:** AI tools were utilized to generate and curate high-quality placeholder images and video assets that match the luxury aesthetic of the Dubai Mall.
