# Forge AI Consultancy - Website V2 Redesign Prompt

**Context:** The current V1 build works technically but feels flat, amateurish, and completely misses the mark for a premium AI consultancy charging £8.5k+ per engagement. This prompt is structured to guide the V2 redesign, ensuring every change reflects a high-end, confident, and editorial aesthetic.

---

## 🚨 Critical Priority (Fix First)
**Bug Fix:** The "Book Call" button is triggering a JavaScript alert popup saying "Calendly Embed Trigger" instead of actually opening Calendly. Users cannot book. **Fix this before any design work begins—it is killing conversions.**

---

## 🎨 Global Design System & Aesthetics
**Target Feel:** Premium, editorial, highly technical. Think *Linear.app*, *Vercel*, *Arc Browser*, *Superhuman*, and *Anthropic*. Dark but warm. Minimalist but rich in texture. Confident and restrained.

### 1. Palette Upgrade
Replace the pure black, stark whites, and basic reds with warmer, expensive-feeling tones:
- **Background:** `#0B0B0D` (Deep charcoal, near-black)
- **Body Text:** `#F5F1EA` (Warm off-white)
- **Primary Accent:** `#FF4A1C` (Warm orange-red)
- **Secondary Accent:** `#7A2E1F` (Deep burnt orange, used for gradients)
- **Card Background:** `#141418` with a `1px` solid border of `#1F1F24`
- **Muted Text:** `#8A8690` (Warm grey)

**Global Texture:** Add a subtle film grain/noise texture overlay across the entire site at ~4% opacity to lift it from a "template" feel to a "designed" feel. (Use a seamless noise PNG or CSS `url()` SVG turbulence).

### 2. Typography Overhaul
Drop the current overly-bold display font. 
- **Headlines (H1, H2):** *PP Neue Montreal* OR *Geist* OR *Inter Tight*
  - Weight: **600 (Semibold)** (Never 800/900)
  - Tracking: `-0.02em` (Slightly tight)
  - Line-Height: `1.05` for hero, `1.15` for section heads.
- **Body:** *Inter* or *Geist*
  - Weight: **400**
  - Line-Height: `1.6`
- **Eyebrow/Labels:** *Geist Mono* or *JetBrains Mono*
  - Uppercase, Tracking `0.12em`, Size `12px-13px`.

### 3. Motion & Interaction
Keep it small, subtle, and everywhere. **Premium = Restraint.**
- **Scroll Reveals:** Fade in + `20px` upward translate on section entry (via Framer Motion or CSS).
- **Hover States:** Soft orange glow on cards, subtle scale (`1.02`), `200ms` ease-out transition.
- **CTA Buttons:** Soft pulsing glow when in the viewport.
- **Cursor (Optional):** Small custom circle cursor that subtly grows when hovering over interactive elements.

---

## 🏗️ Section-by-Section Architecture

### 1. Hero Section
- **Typography:** Reduce to Semibold (600).
- **Subhead Text:** Change to: *"AI consultancy for business owners who know they need automation - but don't know where to start."* (Color: Off-white `#F5F1EA`, not orange).
- **Label:** Add an eyebrow above the H1: `AI CONSULTANCY / EST. 2026` (Geist Mono, orange, 12px).
- **CTA:** Make the button solid orange `#FF4A1C` with a soft glow, remove the bordered grey style.
- **Background:** Use a looped abstract video OR a generated abstract background (see Asset 1 below). Overlay a dark-to-orange radial gradient.
- **Abstract Rule:** Do NOT use UI screens, product screenshots, people at laptops, or literal dashboard visuals.

### 2. Social Proof Strip (NEW)
- **Placement:** Just below the hero.
- **Content:** Minimalist horizontal strip reading *"Trusted by founders building with AI"* alongside 4-5 monochrome logos at ~50% opacity.
- **Note:** Use placeholder/abstract client logos for now until real ones are approved.

### 3. Bloomlip Press Case Study
- **Stats:** Implement an animated counter showing `"$30,000"` ticking up. Ensure the claim is verified.
- **Layout:** Convert old text bullets into elegant icon + text rows.
- **Label:** Add "`CASE STUDY 01`" eyebrow label above the title.
- **Visual:** Add the abstract generated image on the right (see Asset 2 below).

### 4. How It Works (NEW)
- **Placement:** Between Bloomlip section and Services.
- **Layout:** 3-column grid (AUDIT | BUILD | SUPPORT).
- **Content:** 1 generated abstraction icon per column (see Asset 4 below), a short heading, and two sentences describing the step.

### 5. Services & Pricing
- **Pricing Strategy:** Double all base prices, showing the old prices struck-through in orange to signal a "launch discount".
  - *Opportunity Map:* ~~$1,500~~ $750
  - *Single Build:* ~~From $10,000~~ From $5,000
  - *Full Pipeline:* ~~From $20,000~~ From $10,000
- **Tags:** Add "(launch pricing)" explicitly to every tier. Replace the "START HERE" sticker with a sleek, minimalist string: `START HERE` inside the top-left of the first tier card (Geist Mono, orange, uppercase).
- **Card UI:** Subtle vertical `1px` lines between cards. Add an inner edge-glow or slightly taller height to the middle/featured tier.
- **Icons:** Use *Lucide* or *Phosphor* icons (1.5px stroke, orange) for the sub-categories (Content -> Pen, Lead Gen -> Magnet, Reporting -> Chart, Onboarding -> Workflow).
- **Copy Fix:** Check text overflow in the AI Opportunity Map card ("This is where every engagement starts...").
- **Typo Fix:** Change "Zezo" to "Zero".

### 6. FAQ (NEW)
- **Placement:** Just before the footer.
- **Questions:** 
  - What's the turnaround time?
  - Do I need technical knowledge to work with you?
  - What tools do you build with?
  - What happens after the automation is built?
  - Can you integrate with my existing stack?
  - What if it doesn't work?

### 7. Footer
- **Layout:** Build a complete, structured footer.
- **Content:** 
  - Newsletter signup box: *"Get 1 AI automation tip every Sunday"*
  - Social Links (LinkedIn).
  - Contact Email.
  - Navigation repeat (Work, Services, About, Book Call).
  - Micro-copy: *"Built with n8n, Claude, and too much coffee"*
  - Copyright: `© 2026 Forge. All rights reserved.`

---

## 📸 High-Fidelity Image Generation Prompts
*Use these highly detailed prompts in Midjourney, DALL-E 3, or Nano Banana 2 to ensure absolute consistency, premium quality, and the correct lighting/palette.*

### Asset 1: Hero Background
> **Prompt:** A hyper-premium, cinematic abstract background for a luxury AI consultancy website. Extremely minimalist and moody. A deep, rich charcoal base (#0B0B0D) seamlessly blending into a soft, volumetric warm orange (#FF4A1C) radial glow emanating from the centel-left side. Ethereal, microscopic geometric grid lines floating faintly in the dark space. 8k resolution, octane render, soft depth of field, delicate film grain texture overlay. Elegant, mysterious, technical but organic. No text, no UI elements, no people, purely atmospheric lighting and texture. Aspect ratio 16:9.

### Asset 2: Bloomlip Case Study Visual
> **Prompt:** A breathtaking abstract representation of exponential digital scalability and fluid output. A sleek, dark charcoal void (#0B0B0D) where a cluster of luminous, warm-orange (#FF4A1C) particles and data-threads are rising and expanding upward. It looks like a slow-motion explosion of glowing embers or neural pathways activating in an elegant, structured flow. Beautiful volumetric lighting, macro photography aesthetics, soft bokeh background, fine film grain. Evokes momentum and massive scale. No books, no screens, no technology hardware, 100% abstract light dynamics. Aspect ratio 4:5.

### Asset 3: 'Audit' Concept Visual
> **Prompt:** An abstract visualization of complex business systems being mapped and audited. A premium dark canvas with a highly delicate, architectural constellation of ultra-thin orange glowing lines connecting various neural nodes. Some nodes glow with a warm ember light, while others are a muted, matte grey. Soft depth of field, dramatic shadows, highly restrained and minimalist. Inspired by high-end tech editorials. High contrast, sharp details where in focus, fading softly into pure black. Aspect ratio 16:9.

### Asset 4: 'How It Works' Section Icons (Square)
**4.A - Audit Icon:**
> **Prompt:** A minimalist abstract 3D icon representing 'auditing and discovery'. A stylized hovering lens or focal ring made of luminescent, ultra-thin orange materials, floating very close to a dark, textured grid surface. Set against a pure dark charcoal background. Warm lighting accents, subtle film grain, soft diffused neon glow. Centered composition, zero typography, macro render. Aspect Ratio 1:1.

**4.B - Build Icon:**
> **Prompt:** A minimalist abstract 3D icon representing 'building and systems'. Beautifully interconnected geometric shards and clean, architectural nodes forming a sophisticated technological structure. Glowing thin orange light-trails mapping the connections between the dark matte shapes. Pure dark charcoal background. Cinematic rim-lighting, premium industrial design feel. Centered composition, no recognizable UI. Aspect Ratio 1:1.

**4.C - Support Icon:**
> **Prompt:** A minimalist abstract 3D icon representing 'ongoing support and infinite loops'. A flawless, cyclical continuous loop built from translucent, glowing orange glass, with tiny light-nodes flowing along its path. Hovering in a pure, moody dark charcoal void. Diffused warm ambient lighting, highly polished macro 3D render, subtle film grain. Zero text. Aspect Ratio 1:1.

### Asset 5: Founder Photo Treatment Guide
*If applying generative fill or retouching to founder portraits, adhere to these constraints:*
> **Prompt / Style Rule:** Studio portraiture isolated on a pure dark/moody textured charcoal background. Subject is illuminated primarily by a soft, warm orange rim light (kicker) on one side to separate them from the background, with a very soft, neutral-cool key light. The overall color grading should be warm, slightly desaturated, and cinematic, matching a high-end editorial tech magazine cover. Introduce a 4% film grain.
