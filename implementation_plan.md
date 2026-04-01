# Premium Creative Portfolio — React Implementation Plan

## Overview

A cinematic, colourful, responsive portfolio website for a **Graphic Designer + Photo Editor + Cinematic Video Shooter**.  
Built with **React + Vite**, zero backend initially. Design inspired by Vocale but entirely unique — bold, editorial, premium.

---

## Design System

| Token | Value |
|---|---|
| **Primary** | `#FF6B35` (warm cinematic orange) |
| **Accent** | `#C084FC` (electric violet) |
| **Highlight** | `#38BDF8` (sky blue) |
| **Dark BG** | `#0A0A0F` |
| **Card BG** | `rgba(255,255,255,0.04)` |
| **Glass** | `backdrop-filter: blur(20px)` |
| **Font Heading** | Clash Display / Sora (bold editorial) |
| **Font Body** | Inter |
| **Radius** | `16px` cards, `9999px` pills |

---

## Folder Structure

```
frontend/
  src/
    assets/          # images, icons, placeholder media
    components/      # Navbar, Footer, Button, Card, SectionTitle, etc.
    sections/        # Hero, About, Skills, Portfolio, Reels, Instagram, Testimonials, Contact
    pages/           # Home.jsx (assembles all sections)
    hooks/           # useScrollReveal, useIntersectionObserver
    utils/           # constants.js, helpers.js
    styles/          # global.css, variables.css, animations.css
    App.jsx
    main.jsx
backend/             # empty placeholder (Node/Express ready)
```

---

## Sections

### 1. Navbar
- Glassmorphism, floating, sticky
- Logo left, links right
- Mobile hamburger with slide-in drawer
- Active link indicator

### 2. Hero
- Full-viewport cinematic layout
- Animated gradient text headline: **"Frames That Tell Stories"**
- Subheadline: Graphic Design · Photo Editing · Cinematic Shoots
- 3 CTAs: View Work, Watch Reels, Contact Me
- Particle / floating orb background
- Scroll-down indicator

### 3. About
- Split layout: animated text left, visual right
- Bold accent text, personal tone
- Skill badges inline

### 4. Skills
- Animated cards with icon + bar/chip
- Categories: Graphic Design, Photo Editing, Cinematic Editing, Color Grading, Reel Editing, Poster Design, Branding, Social Media Design, Video Shoots

### 5. Portfolio
- Filterable grid (All / Graphic / Photo / Film / Reels / Posters / Brand)
- Masonry-style cards with hover overlay + category tag
- Placeholder gradient images with shimmer

### 6. Reels
- Horizontal scroll reel cards
- Play button overlay, thumbnail hover zoom
- Featured reel embed placeholder

### 7. Instagram
- Two IG handles displayed as premium social cards
- Pink/purple gradient + username + follower hint + Visit Profile button
- Inline post grid preview (placeholder)

### 8. Testimonials
- Elegant quote cards, avatar, name, role
- Staggered reveal animation

### 9. Contact
- Premium form: Name, Email, Subject, Message
- Gradient submit button
- Social links sidebar (Instagram, LinkedIn, YouTube, WhatsApp)

### 10. Footer
- Minimal, dark, branding + nav links

---

## Key Animations
- Scroll-reveal via Intersection Observer (custom hook)
- Text char-by-char stagger on hero
- Card 3D tilt on hover
- Floating orbs in hero background
- Gradient shimmer on skill bars
- Hamburger to X morph on mobile

---

## Verification Plan
- `npm run dev` — confirm dev server starts
- Inspect all 9 sections render correctly
- Test responsive at 375px, 768px, 1280px
- Confirm glassmorphism navbar sticky behavior
- Validate all hover + animation states
