# Zenovate Solutions — Premium Creative & Tech Agency Website

An ultra-modern, high-end, minimal marketing website for **Zenovate Solutions**, a creative + tech agency. Designed with Apple-grade aesthetics, generous whitespace, glassmorphism card layouts, fluid micro-animations, and interactive 3D visual highlights.

## 🚀 Live Demo & Development

This project is built using **Next.js (App Router)** and **Tailwind CSS v4**.

### Getting Started

First, install the dependencies:

```bash
cd website
npm install
```

Next, run the local development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### Build Verification

To compile the production build, run:

```bash
npm run build
```

---

## 🎨 Design System & Branding

The design language of Zenovate Solutions is inspired by premium web designs such as Apple, Linear, and Vercel.

### Core Color Palette
- **Primary Accent (Electric Royal Blue):** `#1733E6`
- **Dark Base / Text (Deep Navy):** `#050A24`
- **Accents (Pure Black):** `#0A0A0A`
- **Secondary Text (Neutral Gray):** `#8B9099`
- **Backgrounds:** Off-white (`#F7F8FA`) and pure White (`#FFFFFF`)
- **Signature Gradient:** `linear-gradient(135deg, #2E4BFF, #0A1F8C, #050A24)` (Used on Hero headings, buttons, and custom 3D accents)

### Typography
- **Headings & Display:** `Inter` (Tight tracking, heavy weight, large sizes utilizing CSS `clamp`)
- **Body & Captions:** `Inter` (Generous line height, readable tracking)

---

## 🛠️ Technology Stack
- **Framework:** Next.js 15 (App Router, Static Prerendering)
- **Styling:** Tailwind CSS v4 + Vanilla CSS custom variables (`globals.css`)
- **Animations:** Framer Motion (for smooth scroll entries, stagger reveals, and custom slider transitions)
- **3D Graphics:** React Three Fiber (R3F) & Three.js (for high-performance interactive 3D scenes and shapes)
- **Icons:** Lucide React

---

## 📂 Project Architecture

```
website/
├── app/                      # Next.js App Router Pages
│   ├── about/                # About Page components & routing
│   ├── contact/              # Contact Page components, Form, & 3D Accent
│   ├── services/             # Services Page & 7 core Service Blocks
│   ├── globals.css           # Brand CSS theme tokens, styles, & utility definitions
│   ├── layout.tsx            # Global HTML wrapper, Inter Font, & SEO Metadata
│   └── page.tsx              # Home Page layout
├── components/               # Reusable UI & Layout Components
│   ├── animations/           # Framer Motion reveal wrappers (ScrollReveal)
│   ├── layout/               # Global Header/Navbar (frosted glass) and Footer
│   ├── sections/             # Page sections (Hero, Stats, Services Preview, etc.)
│   ├── three/                # 3D Fiber canvases & reusable 3D shapes
│   └── ui/                   # Modular UI (Button, GlassCard, TestimonialSlider, AnimatedCounter)
├── lib/                      # Hardcoded brand constants & site data
└── public/                   # Static assets (agency logo, OG images)
```

---

## ✨ Features Implemented

1. **Brand Identity:** Fully custom SVG logo and custom color palette tokens mapped inside Tailwind v4.
2. **Interactive 3D Elements:**
   - **Hero Canvas:** Interactive 3D metallic sphere with an orbital ring reacting to mouse movements.
   - **Contact Accent:** Interactive glossy 3D geometric shape highlighting the contact details.
3. **Animated Counter Components:** Custom `useMotionValue` counters that count up smoothly when scrolled into view.
4. **Smooth Transitions:** Custom Framer Motion-based `ScrollReveal` wrappers for responsive elements that animate on scroll.
5. **Interactive Testimonial Slider:** Clickable slider showing glowing feedback cards with subtle touch support.
6. **Robust Form Validation:** Contact form with feedback, validation on emails, and dynamic client-side messaging.
7. **SEO Optimization:** Full JSON-LD metadata, responsive page configuration, OG tags, custom descriptions, and metadata base URL setup.
