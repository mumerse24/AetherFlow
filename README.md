# AetherFlow - Modern Responsive Landing Page

A visually stunning, high-performance, and fully responsive landing page built for **AetherFlow**—a next-gen AI-powered workspace and automation SaaS platform. Designed and engineered for the DevRise Internship Program (Batch 1, 2026).

Live preview features modern dark-mode styling, glassmorphic elements, vibrant glow gradients, responsive grid/flexbox layouts, and dynamic micro-interactions.

---

## 🚀 Key Features & Interactivity

1. **Sticky Glass Navigation Bar**:
   - Shrinks and adds a blurry glass background (`backdrop-filter`) upon scroll.
   - Highlights active sections in navigation links depending on scroll position.
2. **Mobile-Responsive Hamburger Overlay**:
   - Transforms the navigation menu into a full-height overlay with a smooth slide-in transition on tablets and mobile screens.
   - Automatically closes when a link is selected.
3. **Card Spotlight Mouse-Glow Effect**:
   - Tracks cursor movement on feature cards to render a subtle glowing spotlight gradient following the mouse.
4. **Animated Pricing Period Toggle**:
   - Toggle button slides between Monthly and Yearly subscriptions.
   - Count-up number animation transitions prices with smooth visual feedback when toggled.
5. **Interactive Testimonial Carousel**:
   - Carousel slider showcasing client feedback, roles, and profiles.
   - Manual next/prev arrow buttons and dot navigation.
   - Automatic slide rotation (6 seconds interval) with hover-to-pause logic.
6. **Form Validation with Feedback**:
   - Client-side validation for Name, Email (regex checked), Subject, and Message.
   - Displays real-time error indicators on focus loss (blur) and typing (input).
   - Mock AJAX loading state on submit button and displays a success toast banner upon completion.

---

## 🛠️ Tech Stack & Resources

- **HTML5**: Semantic elements (`<header>`, `<main>`, `<section>`, `<footer>`) for accessibility.
- **CSS3 (Vanilla CSS)**: 
  - Custom variables (`:root`) for color palette, fonts, spacing, shadows, and transitions.
  - Flexbox and CSS Grid layout models.
  - Media queries for responsive breakpoints (Desktop, Tablet, Mobile).
  - Modern filters (`backdrop-filter: blur()`).
- **Vanilla JavaScript**: Pure JS (ES6+) for menu states, slider mechanics, pricing toggle calculations, validation, and layout logic.
- **Fonts**: Google Fonts - [Outfit](https://fonts.google.com/specimen/Outfit) (Headings) and [Inter](https://fonts.google.com/specimen/Inter) (Body Text).
- **Icons**: [Lucide Icons](https://lucide.dev/) (via SVG script embedding).

---

## 📁 Project Structure

```text
Responsive Landing Page/
├── assets/
│   └── dashboard_preview.png  # Generated dashboard UI mockup for Hero image
├── index.html                 # Semantic HTML structure & page sections
├── style.css                  # Custom styling, layout grid/flex, responsiveness
├── script.js                  # Sticky header, slider, forms, and toggles JS
├── package.json               # Development server script config
└── README.md                  # Project overview and setup documentation
```

---

## 💻 Local Setup & Development

### Method A: Vite Dev Server (Recommended)

To run the local developer server using Vite:

1. **Install Node.js dependencies**:
   ```bash
   npm install
   ```
2. **Launch the local dev server**:
   ```bash
   npm run dev
   ```
3. **Open the browser**:
   Click on the local URL printed in the terminal (usually `http://localhost:5173`).

---

### Method B: Directly via File System (No Install Required)

Since the project is built using vanilla technologies:
- You can simply double-click the `index.html` file or run it via a standard code editor extension (like VS Code Live Server) directly. No installations required.

---

## 📐 Responsive Breakpoints

- **Desktop (Large)**: `>= 1200px` (Max layout container `1200px`)
- **Desktop (Regular)**: `1024px - 1199px` (Adjusts grid margins and layouts)
- **Tablets**: `768px - 1023px` (Converts grids to single columns where appropriate, shows mobile toggle)
- **Mobile Phones**: `< 768px` (Header items shift inside burger menu overlay, full-width actions)
- **Narrow Mobile**: `< 480px` (Optimized font sizes and stacked button groups)
