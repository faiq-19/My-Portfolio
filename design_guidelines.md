# Design Guidelines: Personal Portfolio for Associate Software Engineer

## Design Approach
**Reference-Based Design** drawing inspiration from Linear's clean developer aesthetic, Vercel's minimalist professionalism, and Stripe's polished elegance. This creates a modern, technical yet approachable portfolio that stands out in the software engineering space.

## Core Design Principles
- **Technical Elegance**: Clean, structured layouts that reflect engineering precision
- **Creative Professionalism**: Bold typography and strategic use of space
- **Visual Hierarchy**: Clear content progression from hero to detailed sections
- **Dark-First Design**: Optimized for dark mode with light mode as complement

## Color Palette

**Dark Mode (Primary)**
- Background: 220 25% 8% (deep slate)
- Surface: 220 20% 12% (elevated slate)
- Primary Brand: 200 95% 60% (electric blue)
- Text Primary: 220 15% 95%
- Text Secondary: 220 10% 70%
- Accent: 270 70% 65% (subtle purple for highlights)
- Border: 220 15% 20%

**Light Mode**
- Background: 220 20% 98%
- Surface: 0 0% 100%
- Primary Brand: 200 90% 45%
- Text Primary: 220 20% 15%
- Text Secondary: 220 10% 45%
- Border: 220 15% 90%

## Typography
**Font Families**: 
- Headings: Inter (700, 600 weights)
- Body: Inter (400, 500 weights)
- Code/Technical: JetBrains Mono (for skill tags, technical details)

**Scale**:
- Hero Headline: text-6xl lg:text-7xl font-bold
- Section Headings: text-4xl lg:text-5xl font-bold
- Subsection: text-2xl font-semibold
- Body: text-base lg:text-lg
- Caption: text-sm

## Layout System
**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- Section padding: py-20 lg:py-32
- Component spacing: gap-8 to gap-12
- Card padding: p-6 to p-8
- Max container width: max-w-7xl

## Page Structure & Sections

### 1. Hero Section (80vh)
- Full-width dark gradient background
- Left-aligned content (max-w-4xl)
- Large bold headline: "Associate Software Engineer"
- Subheading: "Building elegant solutions at NextKodes"
- Primary CTA: "View Projects" + Secondary CTA: "Get in Touch"
- Professional headshot or abstract geometric visual (right-aligned on desktop)
- Subtle animated gradient overlay

### 2. About Section
- Two-column layout (desktop): Image/Visual + Text
- Brief professional bio (3-4 paragraphs)
- Career highlights and values
- Link to resume/CV
- Background: Slightly lighter than base

### 3. Projects Section (Showcase)
- Grid layout: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Each project card includes:
  - Project thumbnail/screenshot
  - Title and brief description
  - Tech stack tags (pill badges)
  - Links to live demo and GitHub
- Hover effects: Subtle lift and glow
- Staggered reveal on scroll

### 4. Work Experience
- Timeline layout (vertical on mobile, horizontal blocks on desktop)
- Company logo placeholders
- Role, duration, and key achievements
- Background color alternation for visual interest

### 5. Skills Section
- Multi-column grid: grid-cols-2 md:grid-cols-3 lg:grid-cols-4
- Categorized skill groups (Frontend, Backend, Tools, etc.)
- Icon + label format
- Proficiency indication (subtle progress bars or star ratings)
- Use gradient background panel

### 6. Contact Section
- Centered layout with max-w-2xl
- Simple contact form (Name, Email, Message)
- Social links (GitHub, LinkedIn, Twitter)
- Email address display
- Background: Gradient accent

## Component Library

**Cards**: Rounded corners (rounded-xl), subtle border, hover lift effect (translate-y-1), backdrop blur for glass effect on dark backgrounds

**Buttons**: 
- Primary: Solid brand color, rounded-lg, px-6 py-3
- Secondary: Outline variant with backdrop blur when on images
- All buttons: font-medium, smooth transitions

**Form Inputs**: Dark-themed with light borders, rounded-lg, focus ring with brand color

**Badges/Tags**: Small pill shapes (rounded-full), muted backgrounds, code font for tech stack

**Navigation**: Fixed header with blur backdrop, minimal logo/name + nav links, hamburger menu on mobile

## Images

**Hero Image**: 
- Professional headshot with soft vignette OR abstract geometric composition
- Position: Right side on desktop (w-1/3), full-width on mobile
- Treatment: Subtle glow effect, rounded corners

**Project Thumbnails**:
- Screenshots or mockups of projects
- Aspect ratio: 16:9
- Treatment: Rounded corners, subtle shadow

**Work Experience**:
- Company logos (if available)
- Small, grayscale with brand color on hover

## Animations (Minimal)
- Fade-in on scroll for section reveals
- Smooth hover states for cards and buttons
- Subtle parallax on hero section
- No complex scroll-driven animations

## Accessibility
- Consistent dark mode across all form elements
- High contrast ratios (WCAG AA minimum)
- Keyboard navigation support
- Focus indicators on all interactive elements

This design creates a polished, modern portfolio that balances technical professionalism with creative visual appeal, positioning you as a thoughtful, detail-oriented software engineer.