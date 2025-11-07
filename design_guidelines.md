# Design Guidelines: Indian College Admission Recommendation System

## Design Approach

**Selected System**: Material Design principles with modern educational platform aesthetics
**Rationale**: Information-dense application requiring clear hierarchy, strong visual feedback, and data organization. Material Design provides excellent patterns for forms, cards, and data display that suit educational tools.

**Key Design Principles**:
- Clarity over creativity - information must be scannable and digestible
- Progressive disclosure - reveal complexity as needed
- Trust through transparency - show clear eligibility indicators and fit scores
- Responsive data presentation - works seamlessly on mobile and desktop

---

## Typography System

**Font Stack**: 
- Primary: 'Inter' or 'Roboto' (Google Fonts) - clean, highly legible
- Secondary: 'Space Grotesk' for headings (optional distinction)

**Hierarchy**:
- **Hero/H1**: text-4xl md:text-5xl, font-bold, leading-tight
- **Section Headers/H2**: text-3xl md:text-4xl, font-bold
- **Subsections/H3**: text-2xl, font-semibold
- **Card Titles/H4**: text-xl, font-semibold
- **Body Text**: text-base, leading-relaxed
- **Metadata/Labels**: text-sm, font-medium, uppercase tracking-wide
- **Helper Text**: text-sm, leading-snug
- **Micro Copy**: text-xs

---

## Layout System

**Spacing Primitives**: Use Tailwind units of **2, 4, 6, 8, 12, 16** for consistent rhythm
- Tight spacing: p-2, gap-2 (inside components)
- Standard spacing: p-4, gap-4 (between elements)
- Section spacing: py-12 md:py-16, px-6 md:px-8
- Component spacing: mb-6, mt-8

**Grid System**:
- Container: max-w-7xl mx-auto px-4 md:px-6
- Form layouts: Single column on mobile, 2-column md:grid-cols-2 on desktop
- College cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Comparison view: grid-cols-1 lg:grid-cols-2 xl:grid-cols-3

**Breakpoints Strategy**:
- Mobile-first approach
- Stack to single column on mobile
- Expand to multi-column at md: and lg: breakpoints

---

## Component Library

### Navigation
- **Header**: Fixed top navigation with logo left, main navigation center, CTA right
- **Sticky filters sidebar**: On recommendation/search pages (desktop), drawer on mobile
- **Breadcrumbs**: On detail pages for context

### Forms & Inputs
- **Student Profile Form**: Multi-step wizard with progress indicator
  - Step 1: Academic Details (scores, percentages, entrance exams)
  - Step 2: Preferences (location, budget, course type)
  - Step 3: Additional Info (extracurriculars, interests)
- **Input Fields**: Large touch targets (h-12), clear labels above inputs, helper text below
- **Dropdowns/Select**: Native select enhanced with clear visual states
- **Range Sliders**: For budget and score ranges with visible value display
- **Chips/Tags**: Multi-select for locations and interests

### Data Display

**College Cards** (Primary Component):
- Card structure with 4px rounded corners
- Header: College name (text-xl font-bold), tier badge, location
- Body: Quick stats grid (2x2) - Fees, Cutoff, Courses, Ranking
- Footer: "View Details" link, "Add to Compare" checkbox
- **Fit Indicator**: Prominent visual badge (Safe/Moderate/Reach)

**Comparison Table**:
- Sticky header row
- Side-by-side columns (up to 4 colleges)
- Rows: Fees, Cutoff, Placements, Facilities, Location
- Highlight differences

**Detail Pages**:
- Hero section: College name, location, tier badge, key stats row
- Tab navigation: Overview, Courses, Admissions, Placements, Facilities
- Sidebar: Quick actions (Apply, Save, Compare), Contact info

### Interactive Elements

**Filters Panel**:
- Accordion sections for filter categories
- Checkboxes for multi-select (States, Course Types, Exam Types)
- Range sliders for Fees and Cutoffs
- "Clear All" and "Apply Filters" actions

**Search Bar**: 
- Prominent placement with icon
- Real-time suggestions dropdown
- Recent searches display

### Feedback & States

**Badges**:
- Tier indicators: IIT/NIT/IIIT/State/Private
- Fit scores: Safe (score > cutoff+10), Moderate (±10), Reach (below cutoff)
- Deadline urgency: "Closing Soon" tags

**Empty States**: 
- No recommendations found: Helpful message with adjustment suggestions
- No saved colleges: Prompt to explore recommendations

**Loading States**:
- Skeleton screens for college cards during filtering
- Spinner for form submission

---

## Page-Specific Layouts

### Landing/Home Page
- **Hero Section**: 70vh, centered content
  - Headline: "Find Your Perfect College Match"
  - Subheadline: Brief value proposition
  - Primary CTA: "Start Your Search" (large button)
  - Supporting stats: "10,000+ Students Placed | 500+ Colleges"
- **How It Works**: 3-column grid with numbered steps (icons, titles, descriptions)
- **Featured Colleges**: Horizontal scroll/carousel of top college cards
- **Popular Searches**: Tag cloud or button grid of common queries
- **CTA Section**: Encouragement to begin profile creation

### Student Profile Form Page
- **Progress Bar**: Top of page showing 3 steps
- **Form Container**: max-w-3xl centered, generous padding
- **Field Groups**: Logical sections with subtle visual separation
- **Navigation**: "Back" and "Next"/"Submit" buttons, save progress option

### Recommendations Dashboard
- **Header Bar**: Filter count, sort dropdown, view toggle (grid/list)
- **Sidebar Filters** (Desktop): w-64 fixed, filters organized in accordions
- **Results Area**: Main content showing matched colleges
  - Summary: "Showing X colleges matching your profile"
  - Grid of college cards with fit indicators
  - Pagination at bottom
- **Selected for Comparison Bar**: Sticky bottom showing selected colleges with "Compare Now" button

### College Detail Page
- **Hero Banner**: College name, location, hero image (campus photo)
- **Quick Stats Bar**: Fees | Cutoff | Ranking | Placement Rate
- **Tab Content**: Structured information with headings, lists, tables
- **Sidebar**: Apply CTA, eligibility checker, save/share options

### Comparison Page
- **Selected Colleges Header**: College names/logos across top
- **Comparison Table**: Comprehensive side-by-side comparison
- **Sticky Actions**: "Remove" options, "Export Comparison" button

---

## Images

**Hero Section (Landing Page)**:
- Large hero image of diverse Indian students celebrating admission/graduation
- Image should feel aspirational yet achievable
- Subtle gradient overlay for text readability
- Buttons on image should have backdrop-blur-sm background

**College Cards**:
- Small thumbnail images (aspect-ratio-video) of college campuses
- Fallback to college logo if no image

**Detail Pages**:
- Hero image: Campus landmark or aerial view
- Gallery section: 4-6 images of facilities, classrooms, campus life

---

## Animations

**Minimal, Purposeful Only**:
- Smooth transitions on filter application (opacity fade)
- Card hover: subtle lift (translate-y-1)
- Form field focus: border emphasis
- No page transitions, no scroll-triggered animations

---

## Accessibility

- All form inputs with proper labels and ARIA attributes
- Keyboard navigation for all interactive elements
- Focus visible states on all clickable elements
- Adequate contrast for all text (especially on badges/pills)
- Screen reader friendly filter counts and result updates