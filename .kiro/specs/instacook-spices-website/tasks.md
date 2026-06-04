# Implementation Tasks

## Tasks

- [x] 1. Project setup and configuration
  - [x] 1.1 Install dependencies (framer-motion, react-router-dom, react-intersection-observer)
  - [x] 1.2 Configure Tailwind CSS v4 theme tokens in index.css (@theme block)
  - [x] 1.3 Update index.html with SEO meta tags and Google Fonts
  - [x] 1.4 Update vite.config.js with React plugin and asset includes
  - [x] 1.5 Create spec config file

- [x] 2. Shared assets and data
  - [x] 2.1 Create src/assets/index.js with all image/video mappings
  - [x] 2.2 Create src/data/products.js with all 8 product definitions

- [x] 3. Shared components
  - [x] 3.1 Create Navbar component (logo, links, active state, hamburger, sticky)
  - [x] 3.2 Create Footer component (4 columns, social links, copyright)
  - [x] 3.3 Create WhatsAppButton floating component (pulse, tooltip, z-9999)
  - [x] 3.4 Create ScrambleText animation component
  - [x] 3.5 Create ProductCard component (image, name, uses, price, WhatsApp order button)

- [x] 4. Pages
  - [x] 4.1 Build Home page (hero slider, trust strip, about snippet, products preview, why choose us, trust/scale, testimonials+video, newsletter, CTA)
  - [x] 4.2 Build About page (hero, who we are, values, solution/timeline, owner, store gallery, events)
  - [x] 4.3 Build Products page (hero, 8-product grid, spotlight, wholesale section)
  - [x] 4.4 Build FAQ page (hero, 6 accordion items, WhatsApp CTA)
  - [x] 4.5 Build Policy page (8 sections, quick nav, contact CTA)

- [x] 5. App routing
  - [x] 5.1 Update App.jsx with React Router, all 5 routes, Navbar, Footer, WhatsAppButton

- [x] 6. Build verification
  - [x] 6.1 Run npm run build — confirmed 0 errors, 455 modules transformed

- [ ] 7. Finishing touches
  - [ ] 7.1 Add page transition fade between routes in App.jsx using AnimatePresence + motion.div wrapping routes
  - [ ] 7.2 Fix Navbar logo visibility on dark hero backgrounds — make "Spices" sub-label white when navbar is transparent (not scrolled)
  - [ ] 7.3 Replace newsletter alert() with inline animated success state in Home.jsx
  - [ ] 7.4 Add preload="none" to the video element in Home.jsx to prevent eager loading
  - [ ] 7.5 Fix Policy page sticky quick-nav top offset to account for navbar height (top-20 on desktop, top-16 on mobile)
  - [ ] 7.6 Fix og:image in index.html to use a public-folder absolute path (copy 9.jpg to public/og-image.jpg and update meta tag)
  - [ ] 7.7 Update Footer social links with real brand URLs: Instagram (https://www.instagram.com/instacookspices?igsh=b2JwNGt2cjBneG42), Facebook (https://www.facebook.com/hephzyjehfoods), TikTok (https://www.tiktok.com/@instacookspices?_r=1&_t=ZS-961iivpvDtv), LinkedIn (https://www.linkedin.com/company/hephzyjeh-foods-nigeria-limited/), Twitter/X (https://www.tiktok.com/@instacookspices?_r=1&_t=ZS-961iivpvDtv)
  - [ ] 7.8 Widen ProductCard Order button label to "Order Now" and increase tap target padding for mobile accessibility
  - [ ] 7.9 Add visual indicator to FAQ accordion items (subtle left border or background tint) for previously opened state
  - [ ] 7.10 Update all WhatsApp href links throughout the site to use the correct number format (2348183128429) consistently and verify no generic placeholder URLs remain
