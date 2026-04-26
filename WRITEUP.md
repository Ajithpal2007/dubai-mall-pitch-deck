# Dubai Mall Interactive Pitch Deck - Design & Architecture Write-Up

## Design Rationale & Approach

When tasked with building a tool to replace fragmented pitch presentations for one of the world's largest mega-malls, the primary objective was clear: **it must evoke scale, energy, and luxury immediately.** 

### Visual Identity
I opted for a dark-mode, video-first aesthetic. Mega-malls like The Dubai Mall operate at the intersection of high fashion, immense architectural scale, and vibrant nightlife. A stark black background with subtle gold accents (`#d4af37`), paired with glassmorphism (`backdrop-blur`), allows the high-impact video and photography to serve as the sole source of light and color. This mimics the feeling of a cinematic trailer rather than a corporate PowerPoint.

### Non-Linear Storytelling
The brief emphasized that viewers must control their journey. To solve this, I designed a full-screen, animated overlay menu powered by Framer Motion. This "luxury menu" pattern—often seen on sites like Hermès or Apple—removes navigation clutter from the viewing experience but provides instant, staggered access to every sub-module and section of the deck. Whether a salesperson is screen-sharing and needs to jump straight to "Events," or a client is exploring independently, the navigation is frictionless.

### Expandable Architecture
The main deliverable (Phase 1) is a scrolling narrative. However, to prove the architecture is built for Phase 2 expansion, I implemented the **Events Module** as a dedicated Next.js App Router path (`/events`). This proves the codebase can support infinite sub-modules (Sponsorships, Leasing Paths) that share the global layout and navigation while maintaining their own tailored pitches.

## How AI Was Used

AI was deeply integrated into my workflow to move fast at a high level of craft:

1. **Animation Scaffolding:** Writing complex scroll-linked animations manually can be incredibly time-consuming. I used advanced AI coding assistants (Cursor) to rapidly scaffold the `GSAP ScrollTrigger` logic and `Framer Motion` variants.
2. **Design System Migration:** AI helped instantly structure my CSS variables and migrate to the new Tailwind CSS v4 `@theme` directives, allowing me to build out the luxury design tokens in seconds.
3. **Copywriting & Content Mocking:** I utilized LLMs to generate confident, high-energy sales copy that matches the tone of a global real estate destination, and to mock up structured JSON data for the Events module venues.

## What I Would Improve With More Time

While the current deck delivers immediate emotional buy-in, further iterations would focus on deep customization and data:

1. **CMS Integration:** I would integrate a headless CMS (like Sanity or Contentful). The sales team should be able to duplicate the deck and tweak the videos and copy for specific clients (e.g., swapping out general luxury videos for specific watch brand videos if pitching to Rolex) without touching code.
2. **Interactive 3D Elements:** With more time, I would leverage `Three.js` (already present in the dependencies) to create an interactive 3D map of the mall, allowing prospects to physically see where their pop-up or venue would be located relative to the Burj Khalifa.
3. **Analytics Tracking:** Implementing scroll-depth tracking and section-time analytics. This would allow the commercial team to know exactly which modules a prospective tenant spent the most time looking at when they send a standalone link.
