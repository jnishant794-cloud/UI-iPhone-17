# iPhone 17 Pro Max — Cinematic Product Showcase

A premium, scroll-driven product experience built by **Awadh Technology Teams** to demonstrate elite-level UI/UX, motion design, and interactive 3D presentation.

> **Important:** This is a **conceptual portfolio project**. We are **not promoting** any real product. The fictional “iPhone 17 Pro Max” is used only as a design showcase and is **not affiliated with Apple Inc.**

---

## Table of Contents

- [Project Overview](#project-overview)
- [Live Experience Highlights](#live-experience-highlights)
- [Technology Stack](#technology-stack)
- [How It Was Built](#how-it-was-built)
- [Architecture & Data Flow](#architecture--data-flow)
- [Project Structure](#project-structure)
- [Page Sections](#page-sections)
- [Performance Strategy](#performance-strategy)
- [Getting Started](#getting-started)
- [Build & Deployment](#build--deployment)
- [Browser Support](#browser-support)
- [Credits & Disclaimer](#credits--disclaimer)

---

## Project Overview

This website simulates a luxury tech launch page — similar in feel to an Apple keynote, a high-end commercial, and an Awwwards-level portfolio piece. The goal is to impress clients with:

- Cinematic storytelling through scroll
- Real-time 3D product visualization
- Glassmorphism and metallic visual language
- Smooth, GPU-conscious animations at 60 FPS where possible

**Built for:** Client presentations, agency portfolios, and UI/UX capability demonstrations.

**Not built for:** E-commerce, official product sales, or brand endorsement.

---

## Live Experience Highlights

| Section | What the user experiences |
|--------|---------------------------|
| **Hero** | Fullscreen 3D iPhone, floating feature keywords, mouse parallax, cinematic typography |
| **Device Reveal** | Sticky scroll stage, titanium/camera/display callouts, view selector (Front/Back/Side/Detail) |
| **Specifications** | Glass cards with animated counters (chip, storage, camera, battery, etc.) |
| **AI Experience** | Holographic assistant UI mock, neural-network backdrop, AI taglines |
| **Camera** | Fullscreen lens visual, mode switcher (Night, 8K, Portrait, Action, Stabilization) |
| **Performance** | Speed-line effects, stat cards, gaming highlight panel |
| **Pricing** | Minimal luxury pricing card with CTAs |
| **Footer** | Cinematic closing line + navigation + **Awadh Technology** attribution |

---

## Technology Stack

| Layer | Technology | Role |
|-------|------------|------|
| **Framework** | [Next.js 15](https://nextjs.org/) (App Router) | Routing, SSR, production builds |
| **Language** | TypeScript | Type safety across components |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com/) | Utility-first design system |
| **UI Motion** | [Framer Motion](https://www.framer.com/motion/) | Page transitions, scroll-linked UI, hover states |
| **Scroll Animation** | [GSAP](https://gsap.com/) + ScrollTrigger | Reveal & stagger on scroll |
| **Smooth Scroll** | [Lenis](https://lenis.darkroom.engineering/) | Butter-smooth scrolling (synced with GSAP) |
| **3D** | [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) + [Three.js](https://threejs.org/) | WebGL iPhone model, lighting, particles |
| **3D Helpers** | [@react-three/drei](https://github.com/pmndrs/drei) | Camera, meshes, float effects |

---

## How It Was Built

### 1. Design System

- **Palette:** Deep black, space gray, titanium silver, electric blue, soft white, purple accents
- **Typography:** Inter (Google Fonts) — clean, modern, Apple-adjacent feel
- **Effects:** Glassmorphism (`backdrop-filter`), metallic gradient borders, cinematic glows
- **Layout:** Mobile-first responsive grid; desktop uses multi-column feature layouts

### 2. 3D iPhone Model

The phone is **procedurally built in code** (no external `.glb` required):

- Titanium body (`RoundedBox` + `meshStandardMaterial`)
- Screen glass (`meshPhysicalMaterial` with clearcoat)
- Dynamic Island, triple-camera module, side buttons
- Idle rotation & float animation via `useFrame` + `@react-three/drei` `Float`

**Two canvas instances** (Hero + Device) use **visibility detection** — WebGL unmounts when off-screen to save GPU.

### 3. Scroll Storytelling

1. **Lenis** handles smooth wheel/touch scrolling
2. **GSAP ScrollTrigger** is proxied to Lenis so scroll position stays in sync
3. **Framer Motion** `useScroll` / `useTransform` on select sections
4. Elements use `data-scroll-reveal` and `data-scroll-stagger` attributes for GSAP hooks

### 4. Animation Philosophy

- **Hero:** Entrance fades, orbiting keyword pills, parallax (throttled via `requestAnimationFrame`)
- **Specs:** `AnimatedCounter` — numbers count up when scrolled into view
- **Performance:** CSS keyframe animations for speed lines & particles (lighter than dozens of Framer loops)
- **Hydration-safe:** Decorative random layouts use seeded values + `ClientOnly` where needed

---

## Architecture & Data Flow

```
┌─────────────────────────────────────────────────────────────┐
│  app/layout.tsx                                              │
│  ├── SmoothScroll (Lenis + GSAP ScrollTrigger sync)       │
│  └── globals.css (design tokens, glass, perf animations)    │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│  app/page.tsx → PageContent                                  │
│  ├── useGSAPScroll() — registers scroll reveals              │
│  ├── Navigation                                              │
│  └── main → Hero → Device → Specs → AI → Camera → …         │
└─────────────────────────────────────────────────────────────┘
                              │
          ┌───────────────────┼───────────────────┐
          ▼                   ▼                   ▼
   sections/*.tsx      components/three/    lib/constants.ts
   (UI + motion)       Scene, iPhoneModel   (copy, specs data)
```

---

## Project Structure

```
IPhone17pro_Max/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout, fonts, Lenis wrapper
│   │   ├── page.tsx            # Home page entry
│   │   └── globals.css         # Global styles & animation keyframes
│   ├── components/
│   │   ├── PageContent.tsx     # Composes all sections
│   │   ├── Navigation.tsx      # Fixed nav + mobile menu
│   │   ├── providers/
│   │   │   └── SmoothScroll.tsx
│   │   ├── sections/           # One file per scroll section
│   │   │   ├── Hero.tsx
│   │   │   ├── DeviceReveal.tsx
│   │   │   ├── Specifications.tsx
│   │   │   ├── AIExperience.tsx
│   │   │   ├── CameraExperience.tsx
│   │   │   ├── Performance.tsx
│   │   │   ├── Pricing.tsx
│   │   │   └── Footer.tsx
│   │   ├── three/              # WebGL / R3F
│   │   │   ├── Scene.tsx
│   │   │   ├── iPhoneModel.tsx
│   │   │   └── Particles.tsx
│   │   └── ui/                 # Reusable UI primitives
│   ├── hooks/
│   │   ├── useGSAPScroll.ts
│   │   ├── useIsVisible.ts     # Intersection observer for 3D pause
│   │   └── useMouseParallax.ts
│   └── lib/
│       ├── constants.ts        # Specs, features, footer links
│       └── seededRandom.ts     # Deterministic layout values (SSR-safe)
├── package.json
├── next.config.ts
├── tsconfig.json
└── README.md
```

---

## Page Sections

Detailed breakdown for client review:

1. **Hero (`#`)** — Brand impact; 3D product hero; “Beyond Intelligence” headline  
2. **Device (`#device`)** — Engineering story; titanium, camera, display, Dynamic Island  
3. **Specs (`#specs`)** — 8 animated specification cards  
4. **AI (`#ai`)** — Assistant UI concept; “Intelligence Reimagined” narrative  
5. **Camera (`#camera`)** — Interactive mode showcase with lens animation  
6. **Performance (`#performance`)** — Speed & gaming stats  
7. **Pricing (`#pricing`)** — Conceptual pricing ($1999) with CTAs  
8. **Footer** — “The Future Has Arrived” + links + **Awadh Technology** credit  

---

## Performance Strategy

Optimizations applied for smooth scrolling on mid-range devices:

- WebGL canvases **unmount when off-screen** (`useIsVisible`)
- Removed heavy HDR environment maps & 3000-star fields
- Replaced expensive transmission shader with `meshPhysicalMaterial`
- Capped device pixel ratio at `1.5`
- Lenis + GSAP run on a **single synced scroll pipeline**
- Reduced infinite Framer Motion loops; CSS animations for particle effects
- Lighter glass blur on mobile

---

## Getting Started

### Prerequisites

- **Node.js** 18.18+ or 20+ (LTS recommended)
- **npm** 9+

### Install & run locally

```bash
# Clone or open the project folder
cd IPhone17pro_Max

# Install dependencies
npm install

# Start development server
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser.

### Other commands

```bash
npm run build   # Production build
npm run start   # Serve production build
npm run lint    # ESLint check
```

---

## Build & Deployment

This is a standard **Next.js** application. Deploy to:

- [Vercel](https://vercel.com/) (recommended)
- Netlify, AWS Amplify, or any Node.js host supporting Next.js 15

```bash
npm run build
npm run start
```

Environment variables are **not required** for the base showcase.

---

## Browser Support

| Browser | Support |
|---------|---------|
| Chrome / Edge (latest) | Full (recommended) |
| Firefox (latest) | Full |
| Safari (latest) | Full (WebGL + backdrop-filter) |
| Mobile Safari / Chrome | Supported; 3D may use lite mode |

**WebGL** is required for the 3D iPhone. Users with `prefers-reduced-motion` receive reduced smooth-scroll and animation behavior.

---

## Credits & Disclaimer

| | |
|---|---|
| **Created by** | **Awadh Technology Teams** |
| **Purpose** | UI/UX & front-end capability showcase |
| **Product** | Fictional “iPhone 17 Pro Max” — not a real offering |
| **Promotion** | **We are not promoting the product** |
| **Trademarks** | Apple, iPhone, and related marks are property of Apple Inc. This project is not endorsed by or affiliated with Apple. |

For questions about this build, customization, or commercial use, contact **Awadh Technology**.

---

<p align="center">
  <strong>Awadh Technology</strong> · Crafting premium digital experiences
</p>
