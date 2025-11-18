# Hope Street Health Medication Lookup - Design Guidelines

## Design Approach
**Utility-Focused Application**: This is a critical healthcare tool for users under stress with limited digital literacy. Prioritize clarity, accessibility, and reliability over visual flourishes.

## Color System (Accessible & High-Contrast)
- **Primary Blue**: #2C5F8D (headers, links, informational elements)
- **Warning Red**: #C41E3A (warning sections, critical information backgrounds)
- **Success Green**: #2D7D46 (safe/positive information indicators)
- **Background**: #F5F5F5 (main page background, easy on eyes)
- **Text**: #1A1A1A (all body text, high contrast for readability)
- **White**: #FFFFFF (cards, input fields, clean backgrounds)

## Typography Hierarchy
- **Headings (H1/H2)**: 24px-32px, bold weight
- **Body Text**: 16px-18px, regular weight
- **Warning Text**: 16px, bold weight, red background
- **Input Placeholder**: 16px, lighter gray
- **Button Text**: 16px-18px, semi-bold

Use system fonts for maximum compatibility: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif

## Layout & Spacing
- **Mobile (320px-767px)**: Single column, 16px horizontal padding
- **Tablet (768px-1023px)**: Single column, 24px horizontal padding, max-width 720px centered
- **Desktop (1024px+)**: Single column, max-width 800px centered, 32px horizontal padding
- **Vertical Spacing**: 16px (mobile), 24px (tablet), 32px (desktop) between major sections
- **Card Padding**: 20px (mobile), 24px (tablet/desktop)

## Component Specifications

### Search Input
- Height: 48px minimum (56px preferred for easy tapping)
- Border: 2px solid #2C5F8D
- Border-radius: 8px
- Font-size: 16px minimum
- Placeholder: "Type medication name..." in light gray
- Focus state: Darker blue border (#1A4A6D)

### Buttons
- Height: 44px minimum (48px preferred)
- Border-radius: 6px
- Font-size: 16px-18px, semi-bold
- Primary button: #2C5F8D background, white text
- Touch target: Minimum 44px × 44px

### Medication Information Cards
- Background: White (#FFFFFF)
- Border: 1px solid #E0E0E0
- Border-radius: 8px
- Padding: 20px (mobile), 24px (desktop)
- Shadow: Subtle (0 2px 4px rgba(0,0,0,0.1))

### Warning Sections
- Background: #C41E3A
- Text color: White
- Padding: 16px
- Border-radius: 6px
- Icon: ⚠️ or similar warning indicator

## Accessibility Requirements
- **Minimum font size**: 16px on all devices
- **Minimum touch targets**: 44px × 44px for all interactive elements
- **Color contrast**: Minimum 4.5:1 for body text, 3:1 for large text
- **Focus indicators**: Clear blue outline on keyboard navigation
- **No horizontal scrolling** at any breakpoint
- **Simple vocabulary**: Plain English, no medical jargon

## Mobile-First Responsive Strategy
- Design for 320px first (iPhone SE)
- Scale up to tablet (768px) and desktop (1024px+)
- Vertical stacking on mobile, same layout maintained on larger screens
- Search box auto-focuses on page load (mobile)
- Large, finger-friendly tap targets throughout

## Information Display Hierarchy
1. **Generic Name**: Largest, bold (24px-28px)
2. **Brand Names**: Medium, regular (16px-18px), gray color
3. **Primary Use**: Clear heading with green checkmark icon
4. **How to Take**: Pill icon, clear instructions
5. **Warnings**: Red background section, bold text, warning icon
6. **Side Effects**: List format, neutral gray background

## Images
No images required for this application. This is a text-based, information-dense tool prioritizing speed and clarity over visual elements.

## Performance Considerations
- Minimal CSS (no frameworks needed)
- No animation or transitions (fast, immediate feedback)
- Fast load time critical for slow clinic internet
- CSV file cached client-side after first load