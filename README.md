<div align="center">
  <img  src="https://images.pexels.com/photos/3762402/pexels-photo-3762402.jpeg?auto=compress&cs=tinysrgb&w=1200&h=400&fit=crop" alt="LUMÉ SKIN Banner" style="border-radius: 12px; margin-bottom: 24px;" />

  <h1>✨ LUMÉ SKIN</h1>
  <p><strong>Science-backed, cruelty-free premium skincare storefront.</strong></p>
  
  <p>
    <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-15.0-black?style=for-the-badge&logo=next.js" alt="Next.js" /></a>
    <a href="https://reactjs.org/"><img src="https://img.shields.io/badge/React-19.0-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" /></a>
    <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" /></a>
    <a href="https://threejs.org/"><img src="https://img.shields.io/badge/Three.js-WebGL-black?style=for-the-badge&logo=three.js&logoColor=white" alt="Three.js" /></a>
  </p>
</div>

<br />

## 🌟 Overview

**LUMÉ SKIN** is a cutting-edge, headless e-commerce storefront designed for premium skincare brands. It combines a sophisticated user interface with high-performance React architecture. Our primary focus is on a flawless, conversion-optimized user experience paired with immersive micro-interactions.

### 📸 Showcase Visuals

<div align="center">
  <img src="https://images.pexels.com/photos/3762871/pexels-photo-3762871.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Showcase Product" style="border-radius: 8px; width: 48%; display: inline-block;" />
  <img src="https://images.pexels.com/photos/3762804/pexels-photo-3762804.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Clean Beauty" style="border-radius: 8px; width: 48%; display: inline-block;" />
</div>

## 🚀 Features

* 🌓 **Dynamic Theme Engine:** Seamless switching between Dark (Obsidian) and Light mode, persisting preferences via `localStorage` with system preference detection and zero-FOUC (Flash of Unstyled Content).
* 📱 **Flawless Mobile Responsiveness:** Custom breakpoints converting asymmetric grid layouts into streamlined vertical feeds for mobile, alongside a hardware-accelerated animated Navigation Drawer.
* ✨ **Immersive Scroll Animations:** 
  * Custom `ScrollReveal` component using the Intersection Observer API.
  * WebGL/Three.js Particle Fields rendering smoothly in the background.
  * Interactive components like Parallax scrolling limits, staggered feature reveals, and dynamic DOM metric counters (e.g., dynamically counting up to "98%" visible results).
* 🛒 **Fluid Cart & Checkout Flow:** A global `CartContext` architecture handling dynamic quantities, subtotal aggregation, sliding cart sidebar drawer interactions, and simulated high-speed checkout flows.

## 🛠 Tech Stack

* **Framework:** [Next.js 15.0](https://nextjs.org/) (App Router)
* **Library:** [React 19](https://react.dev/)
* **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) alongside custom Vanilla CSS variable architecture
* **Animation:** Custom IntersectionObserver API scripts & CSS Keyframes
* **3D/WebGL:** [Three.js](https://threejs.org/) via React integrations
* **Typography:** Premium Google Fonts (Cormorant Garamond, Inter, Montserrat)
* **Deployment:** Pre-configured and globally optimized for [Vercel](https://vercel.com)

## 🏁 Getting Started

To run the application locally, you will need Node.js `v18+` environment.

1. **Clone the repository**
   ```bash
   git clone https://github.com/Kalpavruksha/LUME-SKIN-.git
   cd LUME-SKIN-
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or yarn install / pnpm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Experience the app**  
   Open [http://localhost:3000](http://localhost:3000) in your browser. Feel free to toggle the theme icon in the top right to explore the immersive light and dark interfaces!

## 📁 Project Structure

```text
src/
├── app/                  # Next.js App Router (Pages, Layouts, Globals)
│   ├── globals.css       # Core theme variables mapping and Tailwind config
│   ├── layout.tsx        # High-order providers & metadata
│   └── page.tsx          # Assembled Homepage sections
├── components/           # Reusable UI & Core Layout Elements
│   ├── home/             # Segmented homepage blocks (Hero, BestSellers, etc.)
│   ├── Header.tsx        # Responsive navigation and theme toggle config
│   └── ScrollReveal.tsx  # Scroll intersection observers logic
├── context/              # Global application state
│   ├── CartContext.tsx   # E-commerce cart logic 
│   └── ThemeContext.tsx  # Dynamic Dark/Light variable injector
└── lib/                  # Utilities & Mock Data
    └── products.ts       # Structured arrays for products mimicking CMS calls
```

## 📜 License
This project is proprietary and built precisely for LUMÉ SKIN internal systems.
