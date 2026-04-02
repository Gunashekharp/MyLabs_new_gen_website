# Mylab Trivitron Website Documentation

## Overview

This project is a high-impact marketing website for **Mylab Trivitron Next Generation Technologies Pvt. Ltd.** It presents the brand as a next-generation diagnostics platform through a cinematic single-page experience built with plain HTML, CSS, and JavaScript.

The primary production-ready site in this workspace is the root-level static website:

- `index.html`
- `styles.css`
- `script.js`

The site combines product storytelling, animated transitions, brand-led visual design, and a dual contact section for Mylabs and Trivitron Digital.ai.

## Project Goals

The website is designed to:

- Position Mylab Trivitron as a unified diagnostics transformation platform
- Showcase key product and program offerings
- Explain the partnership and leadership story
- Create a premium, motion-rich brand experience
- Drive demo requests and partnership conversations

## Primary Stack

This is a **static frontend project** with no build step required for the root website.

### Core technologies

- HTML5
- CSS3
- Vanilla JavaScript

### Runtime libraries loaded from CDN

- [Lenis](https://github.com/darkroomengineering/lenis) for smooth scrolling
- [GSAP](https://greensock.com/gsap/) for animation orchestration
- [GSAP ScrollTrigger](https://greensock.com/scrolltrigger/) for scroll-based motion
- [Lottie Player](https://lottiefiles.com/web-player) is loaded, although the current root page does not visibly depend on a Lottie animation component

### Fonts

- Google Fonts: `Montserrat`

## Main Website Structure

The root `index.html` is a single-page site organized into branded sections:

1. **Preloader**
   Displays the logo, progress bar, and loading percentage before the main page animation begins.
2. **Floating navigation**
   Desktop capsule navigation plus a mobile overlay menu.
3. **Hero**
   Video-backed hero with rotating messaging and a primary CTA.
4. **Products**
   Tabbed showcase for Blood Screening, TB Program, Compact DX, and Compact XL.
5. **Key Differentiators**
   A premium tabbed section that explains the platform advantages.
6. **Marquee**
   Scrolling diagnostic capability strip.
7. **About / Cinematic Story**
   Scroll-driven narrative around partnership, vision and mission, and leadership.
8. **Contact**
   Lead-generation section for Mylabs and a companion CTA for Trivitron Digital.ai.
9. **Footer**
   Brand links, section shortcuts, social links, and legal placeholders.

## File and Folder Guide

### Root production files

- `index.html`: Main single-page website markup
- `styles.css`: All layout, typography, responsive design, and animation styling
- `script.js`: Motion logic, interactivity, scrolling behavior, and section state changes
- `Mylab-Trivitron---Logo---Favicon-removebg-preview.png`: Shared brand image used as favicon and logo source

### Content assets

- `assets/`: Product visuals, leadership images, partnership background art, and brand graphics
- `media/`: Hero video files and related motion media

### Supporting or experimental folders in the workspace

- `mylabs/`: Separate static variant / alternate website work
- `next-cinematic-scroll/`: Next.js-based experimental implementation
- `next-scroll-story/`: Additional scroll-based concept work
- `react-section-transition/`: React-oriented transition experiments
- `video_frames/`: Video-related working assets

These additional folders are **not required** to run the root website. The root documentation in this file focuses on the top-level static site unless you intentionally decide to productize one of the alternate implementations.

## How the Root Site Works

### Markup responsibilities

`index.html` contains:

- Section structure
- Brand copy and marketing content
- Product cards and tab panels
- Leadership and partnership content
- Contact form fields
- External links
- CDN script includes

### Styling responsibilities

`styles.css` contains:

- Brand tokens and theme variables
- Responsive layout rules
- Card, panel, and section styling
- Mobile navigation styling
- Motion-friendly component states
- Background treatments, gradients, glassmorphism, and premium UI effects

### JavaScript responsibilities

`script.js` powers:

- Lenis smooth scrolling integration
- GSAP and ScrollTrigger animations
- Custom cursor and cursor trail
- Magnetic hover behavior
- Mobile menu open/close state
- Preloader animation
- Hero video crossfading
- Hero headline auto-rotation
- About section pinned cinematic scroll storytelling
- Differentiator tabs and autoplay progress
- Product showcase tabs
- Anchor link smooth scrolling
- Navbar hide/show behavior based on scroll direction

## Key Interactive Features

### 1. Smooth scrolling

The page uses Lenis to replace the default scroll feeling with a smoother motion system. Scroll state is synchronized with GSAP `ScrollTrigger` so timeline-based sections stay in sync with scroll progress.

### 2. Motion-aware behavior

The JavaScript checks for:

- reduced motion preferences
- coarse pointer devices
- smaller mobile viewports

On devices where rich motion may be undesirable, several effects are toned down or disabled.

### 3. Hero video system

The hero uses two stacked video layers:

- `media/hero-bg-1.mp4`
- `media/hero-bg-2.mp4`

When one video ends, the script crossfades to the other and restarts playback, creating a looping premium background effect.

### 4. Tabbed content systems

The site contains two tab-driven content areas:

- Product and solution showcase
- Key differentiators showcase

The differentiators section adds autoplay, progress animation, and pointer-driven visual depth.

### 5. Cinematic scroll storytelling

The About section is not a simple static block. On larger screens it behaves like a pinned narrative with staged reveal transitions between scenes. On smaller screens, the layout falls back to a more linear presentation.

## Content Inventory

### Brand positioning

The website frames the company around:

- diagnostics transformation
- integrated platform thinking
- innovation plus delivery
- ecosystem ownership
- national-scale public health enablement

### Product / solution coverage

The current root site highlights:

- Blood Screening
- Tuberculosis Program
- Compact DX
- Compact XL

### Company story coverage

The current root site includes:

- Partnership and JV narrative
- Vision and mission
- Leadership team profiles

### Contact pathways

The current experience supports:

- Contact intent for Mylabs through a visible form
- Visit-through CTA to Trivitron Digital.ai

## Setup and Local Development

### Option 1: Open directly in the browser

Because the root site is static, you can run it by opening `index.html` directly in a browser.

This is the quickest way to review content and layout, but some browsers behave more reliably with local video and asset loading when served over HTTP.

### Option 2: Serve with a lightweight local server

Using a local server is recommended for smoother preview behavior.

### Python

```bash
python -m http.server 8000
```

Then open:

`http://localhost:8000`

### Node.js

If you have Node installed, you can use any static server, for example:

```bash
npx serve .
```

## Editing Guide

### Update text content

Edit `index.html` to change:

- headlines
- descriptions
- CTA labels
- link destinations
- leadership names and titles
- contact copy

### Update colors or typography

Edit the CSS custom properties near the top of `styles.css`:

- `--brand-primary`
- `--brand-secondary`
- `--brand-charcoal`
- text and background variables

### Update images

Replace files in `assets/` and keep filenames the same, or update the matching `src` attributes in `index.html`.

### Update hero videos

Replace:

- `media/hero-bg-1.mp4`
- `media/hero-bg-2.mp4`

If you rename the files, update the `<source>` tags in `index.html`.

### Update product cards

The Products section is fully content-driven from `index.html`. Each panel contains:

- badge text
- product name
- description
- external link
- image source

### Update motion behavior

Edit `script.js` if you want to adjust:

- animation durations
- easing
- autoplay timing
- scroll trigger thresholds
- mobile interaction behavior

## Contact Form Behavior

The Mylabs contact form is currently a **frontend-only form UI**.

Important note:

- The form fields exist in the markup
- There is no submission handler wired to an API, email service, or backend endpoint in the root project
- The current JavaScript only animates the form elements; it does not send data anywhere

If you want the form to become functional, common next steps would be:

- connect it to a serverless form endpoint
- integrate EmailJS, Formspree, Netlify Forms, or a custom backend
- add success and error states
- validate inputs beyond browser-native validation

## External Dependencies and Third-Party Content

The project depends on external resources for some functionality or content:

- Google Fonts for typography
- CDN-hosted Lenis and GSAP libraries
- Some image backgrounds hosted on Unsplash
- External product detail pages on `mylabglobal.com`
- External brand / company destinations such as `trivitrondigital.ai` and `trivitron.com`

For long-term production stability, you may want to:

- self-host critical libraries
- self-host third-party imagery where licensing and ownership allow
- pin dependency versions intentionally and review them periodically

## Responsive Behavior

The site includes mobile-aware adaptations for:

- menu behavior
- scroll offsets
- motion intensity
- cinematic section fallback
- pointer-specific interactions

The JavaScript deliberately reduces or skips some advanced effects on:

- coarse pointer devices
- narrow viewports
- systems with reduced motion enabled

## Deployment

The root site can be deployed on any static hosting platform.

### Suitable options

- Vercel static deployment
- Netlify
- GitHub Pages
- Cloudflare Pages
- Any standard shared hosting that serves HTML/CSS/JS

### Deployment checklist

1. Upload the root files and folders:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `assets/`
   - `media/`
   - logo image files used by the page
2. Make sure file paths remain relative exactly as referenced in `index.html`
3. Confirm video assets are served with correct MIME types
4. Test the site on desktop and mobile
5. Verify that external links open correctly

## Maintenance Notes

When updating this project, pay special attention to:

- preserving section `id` values used by anchor navigation
- keeping tab button and tab panel indices aligned
- maintaining valid `aria-*` relationships for accessible tabs and menus
- verifying image and video paths after renaming files
- checking animation behavior after structural HTML changes

## Known Gaps and Observations

- The contact form is not connected to a backend or email workflow
- The footer includes a `#stats` anchor, but no `stats` section currently exists in the root page
- `Lottie Player` is loaded on the page, but there is no obvious active Lottie component in the root implementation
- Legal links such as Privacy Policy and Terms of Service are currently placeholders

## Suggested Documentation Use

This README is intended to serve as the main technical and project-level documentation for the root website. If the team continues building from this version, a good next documentation layer would be:

- a content-editing guide for non-developers
- a deployment runbook
- a brand asset and media replacement guide
- a form integration specification

## Quick Start Summary

If you only need the essentials:

1. Open or serve the root folder
2. Edit `index.html` for content
3. Edit `styles.css` for design
4. Edit `script.js` for interactions
5. Deploy the root static files to any static host

## Ownership Scope

This README documents the **root static Mylab Trivitron website** as the primary project in this workspace. If you later want, this documentation can be expanded into a full `/docs` folder for:

- content management
- developer onboarding
- deployment procedures
- asset standards
- animation architecture
