# Requirements Document

## Introduction

This document defines the requirements for the InstaCook Spices website — a 5-page React + Tailwind CSS marketing and e-commerce presence for Hephzyjeh Foods Nigeria Limited. The website showcases the InstaCook Spices brand, its product range of 8 Nigerian spices, enables WhatsApp-based ordering, and builds consumer trust through storytelling, imagery, and brand identity.

## Glossary

- **Website**: The 5-page React application described in this document
- **Visitor**: Any person accessing the Website via a browser
- **Navbar**: The persistent top navigation component
- **Footer**: The persistent bottom section component
- **WhatsApp_Button**: The floating contact widget fixed to the bottom-right corner of every page
- **Hero_Slider**: The auto-advancing full-width image carousel on the Home page
- **Product_Card**: A UI card representing a single spice product with name, image, use-case, benefit, and price
- **Accordion**: An expandable/collapsible FAQ item component
- **Scramble_Animation**: A character-scramble text animation used on hero headlines
- **Framer_Motion**: The animation library used throughout the Website
- **React_Router**: The client-side routing library managing page navigation
- **Tailwind_CSS**: The utility-first CSS framework used for all styling (v4 via @tailwindcss/vite)
- **Brand_Red**: The primary brand colour `#E8231A`
- **Brand_Yellow**: The secondary brand colour `#F5A800`
- **Brand_Cream**: The background colour `#FFF8F0`
- **Brand_Dark**: The dark text colour `#1A0A00`

---

## Requirements

### Requirement 1: Project Configuration and Global Setup

**User Story:** As a developer, I want the project correctly configured with all dependencies, theme tokens, fonts, and SEO meta tags, so that the Website renders consistently and is discoverable by search engines.

#### Acceptance Criteria

1. THE Website SHALL use React with Vite, Tailwind CSS v4 via `@tailwindcss/vite`, Framer Motion, React Router DOM, and React Intersection Observer.
2. THE Website SHALL define brand colour tokens (`brand-red`, `brand-yellow`, `brand-cream`, `brand-dark`, etc.) and font families (`display: Playfair Display`, `body: Outfit`) via the Tailwind CSS v4 `@theme` block in `index.css`.
3. THE Website SHALL load Google Fonts (Playfair Display, Outfit) via `<link>` tags in `index.html`.
4. THE `index.html` SHALL include SEO meta tags: `description`, `keywords`, `og:title`, `og:description`, `og:image`, and `theme-color`.
5. THE `html` element SHALL have `scroll-behavior: smooth` applied globally.
6. THE Website SHALL define custom keyframe animations: `text-scramble`, `float`, and `slide-up` accessible as Tailwind utility classes.

### Requirement 2: Navbar Component

**User Story:** As a Visitor, I want a clear and accessible navigation bar, so that I can move between pages easily on any device.

#### Acceptance Criteria

1. THE Navbar SHALL display the InstaCook Spices logo/wordmark on the left.
2. THE Navbar SHALL display navigation links: Home, About, Products, FAQ, and a "Contact" link on the right.
3. THE Navbar SHALL include an "Order on WhatsApp" button styled in Brand_Red on the far right, linking to `https://wa.me/2348183128429`.
4. WHEN a Visitor is on a page whose route matches a nav link, THE Navbar SHALL display a Brand_Red underline beneath that link.
5. WHEN the Visitor scrolls down the page, THE Navbar SHALL become sticky (fixed to the top of the viewport) with a background colour applied.
6. ON screens narrower than 768px, THE Navbar SHALL collapse links into a hamburger menu icon.
7. WHEN the hamburger icon is tapped, THE Navbar SHALL display a full-width dropdown menu containing all navigation links.

### Requirement 3: Footer Component

**User Story:** As a Visitor, I want a comprehensive footer, so that I can find contact details, quick links, and social media profiles.

#### Acceptance Criteria

1. THE Footer SHALL use a dark background colour `#1A0A00` with light text.
2. THE Footer SHALL display four columns: (1) logo and tagline, (2) quick navigation links, (3) contact info (phone: 08183128429, email: hephzyjehfoods@gmail.com), (4) social media icons.
3. THE Footer SHALL include social links for Instagram, Facebook, TikTok, LinkedIn, and Twitter.
4. THE Footer SHALL display a copyright bar at the bottom: "© [year] Hephzyjeh Foods Nigeria Limited. All rights reserved."

### Requirement 4: Floating WhatsApp Button

**User Story:** As a Visitor, I want a persistent WhatsApp contact button, so that I can reach InstaCook Spices on any page without searching for contact info.

#### Acceptance Criteria

1. THE WhatsApp_Button SHALL be fixed at `bottom: 1.5rem; right: 1.5rem` and SHALL appear on all 5 pages.
2. THE WhatsApp_Button SHALL use the WhatsApp brand green `#25D366` as its background colour.
3. THE WhatsApp_Button SHALL display a pulsing animation to draw attention.
4. THE WhatsApp_Button SHALL have a z-index of 9999.
5. WHEN a Visitor hovers over the WhatsApp_Button, THE WhatsApp_Button SHALL display a tooltip reading "Order on WhatsApp".
6. WHEN a Visitor clicks the WhatsApp_Button, THE Website SHALL open `https://wa.me/2348183128429` in a new browser tab.

### Requirement 5: Home Page

**User Story:** As a Visitor, I want an engaging and informative Home page, so that I can quickly understand what InstaCook Spices offers and be motivated to explore or purchase.

#### Acceptance Criteria

1. THE Home Page SHALL display a Hero_Slider with 3 slides using images mapped to `9.jpg`, `10.jpg`, and `16.jpg`.
2. THE Hero_Slider SHALL auto-advance every 5 seconds using a crossfade transition.
3. WHEN the Hero_Slider advances, THE Hero_Slider SHALL animate the slide headline using a Scramble_Animation.
4. THE Home Page SHALL display a trust strip section beneath the hero.
5. THE Home Page SHALL display an "About snippet" section with a brief brand introduction.
6. THE Home Page SHALL display a "Products preview" section showing 6 Product_Cards animated via Framer_Motion `whileInView`.
7. THE Home Page SHALL display a "Why Choose Us" section.
8. THE Home Page SHALL display a "Trust / Scale" section.
9. THE Home Page SHALL display a Testimonials section with a video placeholder (linking to `video 1.mp4`).
10. THE Home Page SHALL display a Newsletter subscription section.
11. THE Home Page SHALL display a Final CTA section.
12. ALL Framer_Motion scroll animations on the Home Page SHALL use `viewport={{ once: false }}`.

### Requirement 6: About Page

**User Story:** As a Visitor, I want to learn about InstaCook Spices' story and values, so that I can build trust before purchasing.

#### Acceptance Criteria

1. THE About Page SHALL display a hero section with a Scramble_Animation headline using `9.jpg` as background.
2. THE About Page SHALL display a "Who We Are" section.
3. THE About Page SHALL display a "Why Our Spices Matter" section.
4. THE About Page SHALL display an "Our Solution" section.
5. THE About Page SHALL display an owner/founder placeholder section (using `Owner.jpeg`).
6. THE About Page SHALL display a store gallery section using images `11.JPG` and `12.JPG`.
7. THE About Page SHALL display an events section using image `19.JPG`.
8. ALL sections SHALL use Framer_Motion scroll-triggered animations with `viewport={{ once: false }}`.

### Requirement 7: Products Page

**User Story:** As a Visitor, I want to browse all InstaCook Spices products with pricing and ordering options, so that I can easily select and purchase what I need.

#### Acceptance Criteria

1. THE Products Page SHALL display a hero section.
2. THE Products Page SHALL display 8 Product_Cards in a responsive grid (1 column mobile, 2 columns tablet, 3 columns desktop) for: Cayenne Pepper, Suya Spice, Pepper Soup Spice Mix, Turmeric Powder, Garlic Powder, Ginger Powder, Cinnamon Powder, and Tapioca.
3. EACH Product_Card SHALL display: product image, name, tagline, use-cases, health benefit, size/weight, and price.
4. EACH Product_Card SHALL include a "Order on WhatsApp" button linking to `https://wa.me/2348183128429?text=Hi, I'd like to order [PRODUCT NAME]`.
5. THE Products Page SHALL display a Wholesale section below the product grid.
6. ALL Product_Cards SHALL animate into view using Framer_Motion `whileInView` with `viewport={{ once: false }}`.

### Requirement 8: FAQ Page

**User Story:** As a Visitor, I want clear answers to common questions about InstaCook Spices products, so that I can make an informed purchasing decision.

#### Acceptance Criteria

1. THE FAQ Page SHALL display a hero section with a Brand_Red background.
2. THE FAQ Page SHALL display 6 FAQ items as Accordion components.
3. WHEN a Visitor clicks an Accordion item, THE Accordion SHALL smoothly expand to reveal the answer.
4. WHEN the same Accordion item is clicked again, THE Accordion SHALL smoothly collapse.
5. THE Accordion chevron icon SHALL rotate 180° WHEN the item is expanded.
6. THE FAQ Page SHALL display a WhatsApp CTA section below the accordion.
7. ONLY one Accordion item SHALL be expanded at a time.

### Requirement 9: Policy Page

**User Story:** As a Visitor, I want to read InstaCook Spices' policies, so that I can understand my rights and the terms of purchase.

#### Acceptance Criteria

1. THE Policy Page SHALL display 8 policy sections: Return Policy, Refund Policy, Customer Satisfaction, Quality Guarantee, Wholesale Terms, Shipping Policy, Privacy Policy, and Contact Policy.
2. EACH policy section SHALL have a clear heading and descriptive content.
3. THE Policy Page SHALL use clear typographic hierarchy with the `display` font for headings and `body` font for content.

### Requirement 10: Responsiveness and Accessibility

**User Story:** As a Visitor on any device, I want the Website to be usable on mobile, tablet, and desktop, so that I can browse and order regardless of screen size.

#### Acceptance Criteria

1. THE Website SHALL be built mobile-first, with breakpoints for tablet (md: 768px) and desktop (lg: 1024px).
2. THE Navbar SHALL collapse to a hamburger menu on screens narrower than 768px.
3. THE product grid SHALL display 1 column on mobile, 2 columns on tablet, and 3 columns on desktop.
4. ALL images SHALL use `object-fit: cover` and be responsive with defined aspect ratios.
5. THE Website SHALL pass basic keyboard navigation for interactive elements (links, buttons, accordions).
