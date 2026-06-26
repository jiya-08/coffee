# KOFYCA - Premium Luxury Coffee Brand Store ☕✨

> **"Every Cup Begins With Passion."**

Welcome to **KOFYCA**, a premium, luxury, minimal e-commerce website designed for an upscale packaged coffee brand. Built with **React**, **Vite**, **Three.js**, **GSAP**, and **Tailwind CSS**, this site offers an immersive digital experience that goes beyond standard product listing pages.

---

## 🌟 Premium Features

### 1. Interactive 3D Coffee Pouch (`Three.js`)
* Fully interactive, 360-degree rotation of the flagship KOFYCA coffee bags on click-and-drag.
* High-resolution labels drawn dynamically on HTML5 canvas and rendered as live textures.
* Floating orbital coffee beans reacting to cursor movement and scroll events.

### 2. Animated Coffee Explorer (The Barista)
* A vector-based character guide that interacts with the user dynamically.
* Supports **10 distinct poses** (e.g. `idle`, `walking`, `pointing`, `smelling`, `carrying`, `pouring`, `sitting`, `celebrating`).
* Features absolute speech bubbles with context-aware copywriting throughout sections.

### 3. Scroll-Linked Story Mode
* Toggle full-screen immersive storytelling on the product details page.
* As you scroll, the Coffee Explorer walks along, guiding you through pouch features: vacuum-packed sealing, handpicked beans, roasting profiles, and brewing.
* Scroll progression ends with an explosion of coffee particles and a luxury checkout card.

### 4. Interactive Flavor Wheel & Coffee Meter
* Hover-based flavor segment mapping (Chocolate, Nutty, Hazelnut, Honey, Dark Cocoa, Caramel).
* Dynamic coffee strength and roast intensity indicators.
* Detailed nutritional facts and product details.

### 5. Multi-Channel Shopping
* Buy Direct checkout flow.
* Deep links to official brand pages on **Amazon** and **Flipkart**.

---

## 🎨 Design System & Aesthetics
* **Theme**: Modern warm light-theme with premium gradients, rising steam animations, and mouse-glow trails.
* **Palette**: 
  - `Primary Red` (`#D91F1F`) - Brand signature logo color.
  - `Coffee Brown` (`#3B2418`) - Typography and primary buttons.
  - `Warm Beige` (`#FFF9F5`) - Primary background.
  - `Cream` (`#F8F3EE`) - Component panels and cards.
  - `Gold Accent` (`#C9A227`) - Star ratings and premium highlights.
* **Typography**:
  - **Headings**: `Playfair Display` (Classic bold serif).
  - **Body**: `Poppins` (Clean sans-serif).

---

## 🚀 Tech Stack
* **Frontend**: React (Hooks, Context API, Router)
* **Build Tool**: Vite (Ultra-fast HMR)
* **3D Rendering**: Three.js
* **Animations**: GSAP (GreenSock Animation Platform) + Tailwind transitions
* **Icons**: Lucide React
* **Styling**: Tailwind CSS + Custom CSS modules for custom canvas & cursor effects

---

## 💻 Getting Started

### Prerequisites
* Node.js (v18+)
* npm or yarn

### Installation
1. Clone the repository:
   ```bash
   git clone <your-repository-url>
   cd coffee
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the local development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

4. Build for production:
   ```bash
   npm run build
   ```
   The production-ready assets will be generated in the `/dist` directory.

---

## 🌐 Deployment

This project is configured for one-click deployment to **Netlify** or **GitHub Pages**.

### Deploy to Netlify (CLI)
1. Build the project:
   ```bash
   npm run build
   ```
2. Deploy the build:
   ```bash
   npx netlify deploy --dir=dist --prod
   ```

---

*Made with passion by KOFYCA.*
