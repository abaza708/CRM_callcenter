# GOOD TEAM CRM - Design Style Guide

## Design Philosophy

### Visual Language
The GOOD TEAM CRM embodies a professional, modern, and trustworthy aesthetic that reflects efficiency and reliability in call center operations. The design balances sophistication with accessibility, creating an environment where operators can work productively while feeling supported by the system.

### Color Palette
**Primary Colors:**
- Deep Navy (#1e293b) - Primary brand color, conveying trust and professionalism
- Soft Blue (#3b82f6) - Interactive elements, links, and call-to-action buttons
- Light Gray (#f8fafc) - Background and neutral areas
- White (#ffffff) - Content backgrounds and text areas

**Accent Colors:**
- Success Green (#10b981) - Positive actions, completed tasks, success states
- Warning Orange (#f59e0b) - Pending items, attention-required elements
- Error Red (#ef4444) - Error states, critical alerts, deletion actions
- Info Purple (#8b5cf6) - Informational elements, tips, guidance

**Text Colors:**
- Primary Text (#1e293b) - Main content and headings
- Secondary Text (#64748b) - Subtitles, descriptions, metadata
- Light Text (#94a3b8) - Placeholders, disabled states

### Typography
**Primary Font:** Inter (Sans-serif)
- Clean, modern, and highly readable
- Excellent for both headings and body text
- Supports multiple weights and styles

**Font Hierarchy:**
- H1: 32px, Bold - Page titles and main headings
- H2: 24px, Semibold - Section headings
- H3: 20px, Medium - Subsection headings
- Body: 16px, Regular - Main content text
- Small: 14px, Regular - Secondary information
- Caption: 12px, Regular - Labels and metadata

## Visual Effects & Styling

### Background Effects
**Aurora Gradient Flow:**
- Subtle animated gradient background using CSS animations
- Colors: Deep Navy to Soft Blue with opacity variations
- Creates a sense of movement and modernity without distraction
- Implemented using CSS custom properties and keyframe animations

### Animation Library Usage
**Anime.js Effects:**
- Smooth page transitions and element entrances
- Staggered animations for lists and cards
- Micro-interactions for buttons and form elements
- Loading state animations with progress indicators

**Typed.js Implementation:**
- Dynamic text effects for welcome messages
- Typewriter animation for system notifications
- Used sparingly for emphasis and engagement

**Splide Carousels:**
- Smooth image galleries for user avatars
- Infinite scrolling for testimonials or feature highlights
- Responsive design with touch/swipe support

### Interactive Elements
**Button Styles:**
- Primary: Soft Blue background with white text
- Secondary: White background with navy border
- Ghost: Transparent with colored text and hover states
- All buttons include subtle shadow and hover animations

**Card Components:**
- Clean white backgrounds with subtle shadows
- Rounded corners (8px border-radius)
- Hover effects with slight elevation increase
- Smooth transitions for all state changes

**Form Elements:**
- Modern input styling with floating labels
- Clear focus states with colored borders
- Validation feedback with appropriate colors
- Consistent spacing and alignment

### Header Effects
**Navigation Bar:**
- Fixed position with backdrop blur effect
- Smooth color transitions on scroll
- Logo with subtle animation on load
- Responsive hamburger menu for mobile

**Dashboard Header:**
- User profile dropdown with smooth animations
- Notification bell with pulse animation for new alerts
- Search bar with expanding focus animation

### Data Visualization
**Chart Styling:**
- Consistent color palette across all charts
- Clean, minimal design with clear labels
- Smooth animations for data updates
- Responsive design for various screen sizes

**Table Design:**
- Alternating row colors for better readability
- Hover states for interactive rows
- Sortable columns with visual indicators
- Pagination with smooth transitions

### Mobile Responsiveness
**Breakpoints:**
- Mobile: 320px - 768px
- Tablet: 768px - 1024px
- Desktop: 1024px+

**Mobile-specific Adjustments:**
- Larger touch targets (minimum 44px)
- Simplified navigation with drawer menu
- Optimized form layouts for vertical scrolling
- Reduced animation complexity for performance

### Accessibility Features
**Color Contrast:**
- All text meets WCAG 2.1 AA standards (4.5:1 contrast ratio)
- Interactive elements have clear focus indicators
- Color is never the only way to convey information

**Motion Preferences:**
- Respect user's reduced motion preferences
- Provide toggle for animation preferences
- Essential animations only when motion is reduced

### Logo Design
**GOOD TEAM Logo Concept:**
- Modern wordmark with custom typography
- Subtle icon element representing connectivity and teamwork
- Scalable vector design for various applications
- Color variations for light and dark backgrounds

### Component Library Integration
**shadcn/ui Components:**
- Consistent styling across all UI components
- Custom theming to match brand colors
- Proper TypeScript integration
- Accessibility-compliant implementations

### Dark Mode Support
**Dark Theme Adjustments:**
- Inverted color palette with reduced contrast
- Darker backgrounds (#0f172a) with lighter text
- Adjusted accent colors for better visibility
- Smooth theme transition animations

This design system creates a cohesive, professional, and user-friendly interface that enhances productivity while maintaining visual appeal and accessibility standards.