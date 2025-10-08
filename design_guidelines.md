# DealerDelight Design Guidelines

## Design Approach
**Product-Led SaaS Landing Page** - Modern SaaS platform inspired by Shopify, Stripe, and Notion. Focus on product demonstration, instant trial access, social proof, and self-service conversion. Emphasize "try it now" over "contact us".

## Core Design Principles
1. **Product-First**: Lead with product visuals and functionality, not marketing speak
2. **Instant Access**: Emphasize "Start Free Trial" over "Contact Sales"
3. **Social Proof**: Customer logos, metrics, and testimonials front and center
4. **Visual Hierarchy**: Use gradient text, depth, and modern effects for impact

## Color Palette

### Light Mode
- **Primary Blue**: 215 85% 45% (Professional, trustworthy - buttons, links, accents)
- **Deep Blue**: 215 90% 35% (Headings, important text, hover states)
- **Vibrant Orange**: 25 95% 55% (CTAs, highlights, conversion points)
- **Light Background**: 210 20% 98% (Page background, cards)
- **Neutral Gray**: 215 15% 25% (Body text)
- **Border Gray**: 215 15% 88% (Dividers, card borders)

### Dark Mode
- **Primary Blue**: 215 75% 60%
- **Deep Blue**: 215 80% 70%
- **Vibrant Orange**: 25 90% 60%
- **Dark Background**: 215 25% 8%
- **Card Background**: 215 20% 12%
- **Text Light**: 215 10% 90%
- **Border Dark**: 215 20% 20%

## Typography
- **Primary Font**: 'Inter' from Google Fonts (CDN)
- **Accent Font**: 'Poppins' for headings (CDN)

### Type Scale
- **Hero Headline**: text-5xl md:text-6xl lg:text-7xl, font-bold, Poppins
- **Section Headlines**: text-3xl md:text-4xl lg:text-5xl, font-bold, Poppins
- **Subsection Titles**: text-xl md:text-2xl, font-semibold, Inter
- **Body Text**: text-base md:text-lg, font-normal, Inter, leading-relaxed
- **Small Text**: text-sm, Inter

## Layout System
**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24 consistently
- **Section Padding**: py-16 md:py-24 lg:py-32
- **Container**: max-w-7xl mx-auto px-4 md:px-6 lg:px-8
- **Content Width**: max-w-6xl for full sections, max-w-3xl for text-focused content
- **Grid Gaps**: gap-6 md:gap-8 lg:gap-12

## Component Library

### Buttons
- **Primary CTA**: bg-orange, text-white, px-8 py-4, rounded-lg, text-lg font-semibold, shadow-lg, hover:shadow-xl
- **Secondary CTA**: bg-blue, text-white, px-6 py-3, rounded-lg, font-semibold
- **Ghost Button** (on images): backdrop-blur-md bg-white/10 border-2 border-white, text-white, px-6 py-3, rounded-lg

### Cards
- **Template Cards**: Rounded-xl, shadow-lg, border, hover:shadow-2xl transition, overflow-hidden
- **Feature Cards**: bg-white dark:bg-card-dark, p-8, rounded-2xl, border, shadow-sm
- **Pricing Card**: border-2 border-blue, rounded-2xl, p-8 md:p-12, shadow-2xl, hover:scale-105 transition

### Icons
- Use **Heroicons** via CDN for all UI icons (outline style for features, solid for CTAs)
- Icon sizes: h-6 w-6 for inline, h-12 w-12 md:h-16 md:w-16 for feature sections

### Forms
- **Input Fields**: border-2 border-gray, rounded-lg, px-4 py-3, focus:border-blue focus:ring-2 focus:ring-blue/20
- **Labels**: text-sm font-semibold text-gray mb-2
- **Submit Button**: Full-width orange CTA style
- **Form Layout**: Single column on mobile, 2-column grid on md+

## Section-Specific Design

### Hero Section
- **Height**: min-h-screen with flex centering
- **Background**: Large hero image showing modern car dealership (overlay: bg-gradient-to-b from-black/60 to-black/40)
- **Layout**: Centered content with headline, subheadline, dual CTAs
- **CTA Placement**: Primary "Get Started" (orange) + Secondary "Watch Demo" (ghost)

### Problem Section
- **Layout**: 3-column grid (stack on mobile)
- **Cards**: Icon + bold title + description, subtle hover animations
- **Background**: Light background color to differentiate

### Solution Section
- **Layout**: 3-column feature grid with large icons
- **Icons**: Circular bg-blue/10 containers, h-16 w-16 icons
- **Emphasis**: Each feature gets equal visual weight

### Templates Preview
- **Layout**: 3-column grid with equal-height cards
- **Images**: Template screenshots (16:10 aspect ratio)
- **Interaction**: "View Demo" button reveals on hover
- **Link**: Routes to /demo page

### Pricing Section
- **Layout**: Centered single card (max-w-md)
- **Emphasis**: Large price display, checkmark list, prominent CTA
- **Badge**: "Most Popular" or "Best Value" ribbon (optional accent)

### Lead Form Section
- **Background**: Subtle blue gradient background
- **Layout**: 2-column on desktop (form left, benefits/testimonial right)
- **Fields**: Name, Email, Phone (with formatting), Dealership Name, Message (textarea)
- **Visual**: Form validation states, loading spinner on submit

### Footer
- **Layout**: 4-column grid (Company, Product, Resources, Contact) + bottom bar
- **Style**: Dark background (bg-deep-blue), light text
- **Social Icons**: Subtle hover animations

## Images
- **Hero Image**: Modern, professional car dealership showroom interior or exterior (wide landscape, high-quality)
- **Template Preview Screenshots**: 3 distinct dealership website designs showing vehicle inventory grids
- **Position**: Hero as full-width background, templates as contained card images

## Animations
- **Scroll Animations**: Subtle fade-in on section entry (use Intersection Observer)
- **Button Hovers**: Scale and shadow changes only
- **Card Interactions**: Minimal lift on hover
- **Form**: Smooth validation feedback
- **Principle**: Enhance, don't distract - all animations under 300ms

## Accessibility
- WCAG AA contrast ratios minimum
- Focus states on all interactive elements (ring-2 ring-offset-2)
- Form labels properly associated
- Semantic HTML structure
- Dark mode maintains readability

## Mobile Optimization
- Touch-friendly tap targets (min 44x44px)
- Simplified navigation (hamburger menu)
- Stacked layouts for grids
- Larger font sizes for readability
- Full-width CTAs on mobile