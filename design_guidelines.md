# DealerDelight Design Guidelines

## Design Approach
**Sales-Led SaaS Platform** - Minimalist, clean design inspired by Apple's aesthetic. Focus on scheduled demos, enterprise credibility, and personal consultation. Emphasize "Book a Demo" over instant trial access.

## Core Design Principles
1. **Minimalist First**: Clean white space, subtle accents, refined typography
2. **Sales-Focused**: Lead capture and demo booking as primary conversion goals
3. **Enterprise Credibility**: Professional presentation, client success stories, trust indicators
4. **Visual Restraint**: Remove decorative elements, focus on content and clarity

## Color Palette

### Light Mode
- **Primary Blue**: 215 60% 50% (Professional, subtle - buttons, links)
- **Dark Text**: 215 25% 20% (Headings, body text)
- **Muted Text**: 215 15% 45% (Secondary information)
- **Background**: 0 0% 100% (Pure white for maximum clarity)
- **Card Background**: 210 20% 98% (Subtle off-white for cards)
- **Border**: 215 20% 88% (Very subtle borders)
- **Accent**: 215 70% 55% (Minimal use for key interactive elements)

### Dark Mode
- **Primary Blue**: 215 70% 65% (Softer blue for dark backgrounds)
- **Light Text**: 215 15% 95% (High contrast text)
- **Muted Text**: 215 10% 70% (Secondary text)
- **Background**: 215 28% 10% (Deep dark background)
- **Card Background**: 215 25% 14% (Slightly elevated cards)
- **Border**: 215 20% 22% (Subtle borders)

## Typography
- **Primary Font**: 'Inter' from Google Fonts (CDN) - used for all text
- **Weight Hierarchy**: Use font weights to create hierarchy instead of different fonts

### Type Scale
- **Hero Headline**: text-5xl md:text-6xl lg:text-7xl, font-semibold (not bold), Inter
- **Section Headlines**: text-3xl md:text-4xl lg:text-5xl, font-semibold, Inter
- **Subsection Titles**: text-xl md:text-2xl, font-medium, Inter
- **Body Text**: text-base md:text-lg, font-normal, Inter, leading-relaxed
- **Small Text**: text-sm, font-normal, Inter

## Layout System
**Generous White Space**: Apple-style breathing room between elements
- **Section Padding**: py-20 md:py-28 lg:py-36 (increased from previous)
- **Container**: max-w-7xl mx-auto px-6 md:px-8 lg:px-12
- **Content Width**: max-w-5xl for sections, max-w-2xl for centered text
- **Grid Gaps**: gap-8 md:gap-12 lg:gap-16 (generous spacing)

## Component Library

### Buttons
- **Primary CTA**: bg-primary, text-white, px-8 py-4, rounded-lg, font-medium, subtle shadow
- **Secondary Button**: border-2 border-border, bg-transparent, px-6 py-3, rounded-lg, font-medium
- **Ghost Button**: No border, subtle hover states only
- **Note**: NO bright colors, NO gradients, subtle hover elevations only

### Cards
- **Minimal Cards**: bg-card, very subtle border or no border, rounded-xl, minimal shadow
- **Feature Cards**: Clean white/card background, p-8, rounded-2xl, border-0 or subtle border
- **Pricing Card**: Subtle border, rounded-2xl, p-10 md:p-14, minimal shadow
- **Principle**: Less decoration, more white space

### Icons
- Use **Lucide React** icons throughout (outline style for consistency)
- Icon sizes: h-5 w-5 for inline, h-8 w-8 md:h-10 md:w-10 for features
- Subtle icon colors matching text hierarchy

### Forms
- **Input Fields**: border border-border, rounded-lg, px-4 py-3.5, focus:border-primary focus:ring-1 focus:ring-primary/20
- **Labels**: text-sm font-medium text-foreground mb-2
- **Submit Button**: Primary CTA style
- **Form Layout**: Single column, clean spacing, labels above inputs
- **Validation**: Subtle error states, no aggressive red colors

## Section-Specific Design

### Hero Section
- **Height**: min-h-screen with flex centering
- **Background**: Large professional image with subtle dark overlay (bg-black/40)
- **Layout**: Centered content, generous white space
- **CTA**: Primary "Book My Free Demo" button, NO secondary CTAs cluttering the space
- **Copy**: Sales-focused messaging about personalized demos

### Social Proof Section
- **Layout**: Horizontal metrics strip or simple 3-column grid
- **Style**: Minimal, clean numbers with subtle descriptions
- **Background**: Clean white or very subtle background

### Product Showcase / Features
- **Layout**: 3-column grid (stack on mobile)
- **Cards**: Minimal styling, clean icons, clear hierarchy
- **Icons**: Subtle, monochrome or primary color only
- **No gradients**: Simple text, generous spacing

### Templates Preview
- **Layout**: 3-column grid with equal-height cards
- **Images**: Clean template screenshots
- **Cards**: Minimal borders, subtle shadows, generous padding
- **Buttons**: Understated "View Demo" buttons

### Pricing Section
- **Layout**: Centered single card (max-w-xl)
- **Style**: Clean, minimal borders, subtle shadows
- **Price Display**: Large but refined typography
- **CTA**: "Book My Free Demo" (sales-led, not self-service trial)

### Lead Capture Form
- **Purpose**: Comprehensive demo booking form
- **Fields**: Full Name, Work Email, Phone, Dealership Name, Message/Requirements
- **Layout**: Single column, clean spacing
- **CTA**: "Book My Free Demo" or "Request Demo"
- **Style**: Minimal, professional, Apple-like simplicity

### Footer
- **Layout**: Clean 4-column grid + bottom bar
- **Style**: Dark background with light text, subtle styling
- **Content**: Contact info, links, minimal decoration

## Images
- **Hero Image**: Professional dealership environment, subtle overlay
- **Template Screenshots**: Clean, minimal UI designs
- **Principle**: High-quality, professionally shot images only

## Animations
- **Minimal Motion**: Subtle fades only, no excessive animations
- **Hover States**: Slight elevation or color shift, very subtle
- **Transitions**: 200ms max, ease-in-out
- **Principle**: Barely noticeable, enhancing not distracting

## Accessibility
- WCAG AA contrast ratios minimum
- Focus states on all interactive elements
- Semantic HTML
- Dark mode with proper contrast

## Mobile Optimization
- Generous touch targets (min 44x44px)
- Stacked layouts
- Full-width CTAs
- Readable typography sizes

## Key Differences from Previous Design
1. **NO gradients** on text or backgrounds
2. **NO vibrant orange** - subtle blue accents only
3. **More white space** - Apple-style breathing room
4. **Simpler typography** - One font family, weight-based hierarchy
5. **Minimal decoration** - Remove unnecessary visual elements
6. **Sales-led CTAs** - "Book Demo" not "Start Trial"
7. **Comprehensive forms** - Full lead capture, not simplified signup
