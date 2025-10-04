# Workforce Shift Scheduling Application - Design Guidelines

## Design Approach
**System**: Hybrid of Linear (clean productivity aesthetics) + Carbon Design (data-heavy tables)
**Rationale**: Utility-focused workforce management requiring efficient information display, quick scanning, and professional credibility. Green accent maintained for brand consistency.

## Core Design Elements

### A. Color Palette

**Dark Mode (Primary)**
- Background Base: 220 13% 9% (deep slate)
- Surface Elevated: 220 13% 12%
- Surface Interactive: 220 13% 15%
- Border Subtle: 220 13% 20%
- Text Primary: 220 9% 98%
- Text Secondary: 220 9% 70%

**Brand & Accent**
- Primary Green: 142 76% 45% (existing green accent)
- Green Hover: 142 76% 40%
- Green Muted: 142 40% 25% (for backgrounds)
- Published Indicator: 142 76% 35% (solid badges)
- Warning Orange: 38 92% 50% (shift conflicts)
- Info Blue: 210 100% 60% (notifications)

**Light Mode** 
- Background: 0 0% 100%
- Surface: 220 13% 97%
- Text Primary: 220 13% 15%
- Borders: 220 13% 88%

### B. Typography
**Fonts**: Inter (primary), JetBrains Mono (shift codes/times)
- Headers: 600 weight, tracking-tight
- Body: 400/500 weight, leading-relaxed
- Table Text: 500 weight, text-sm
- Shift Codes: mono font, uppercase, text-xs

### C. Layout System
**Spacing Primitives**: 2, 3, 4, 6, 8, 12, 16 tailwind units
- Sidebar: w-64 (expanded), w-16 (collapsed)
- Main Content: max-w-none with px-6 py-4
- Table Cell Padding: p-3
- Card Spacing: p-4, gap-4
- Section Spacing: space-y-6

### D. Component Library

**Sidebar Navigation**
- Collapsible with smooth transition (300ms ease)
- Icon-only when collapsed (w-16), full with text (w-64)
- Active state: green left border (3px), green/10 background
- Hover: surface-interactive background
- Group headers with dividers in expanded state
- Bottom-pinned user profile and settings

**Week Display Header**
- Full-width sticky header (top-0 z-10)
- Week navigation: Previous/Current/Next with arrow buttons
- Published indicator: Green pill badge with "Published" text + check icon
- Draft state: Gray outlined badge with "Draft" text
- Quick actions: Publish Week, Copy Schedule, Export buttons aligned right
- Date range prominently displayed: "Week of Dec 9-15, 2024"

**Shift Table**
- Sticky column headers with day/date
- Employee names in fixed left column (sticky)
- Grid cells: 140px min-width for shift cards
- Shift Cards:
  - Rounded (6px), surface-elevated background
  - Top colored strip (4px) matching shift type (Early: blue, Mid: green, Late: orange, Night: purple)
  - Time range in mono font (9:00 AM - 5:00 PM)
  - Shift code badge (E1, M2, L1, N1)
  - Hover: slight elevation with shadow
  - Click: expand inline with notes/details
- Empty cells: dashed border with "+" icon on hover
- Drag-and-drop affordance with grab cursor

**Shift Type Legend**
- Compact horizontal strip above table
- Color-coded squares with labels (Early, Mid, Late, Night, Off)
- Total hours per type displayed

**Filter & Search Bar**
- Top of content area, below week header
- Search employees (icon + placeholder)
- Dropdown filters: Department, Shift Type, Status
- Active filters shown as dismissible chips
- Clear all filters link

**Status Indicators**
- Published Week: Solid green pill badge with checkmark
- Draft Week: Outlined gray badge
- Conflict Warning: Orange triangle icon with tooltip
- Understaffed: Red dot with count
- Overstaffed: Yellow dot with count

**Action Buttons**
- Primary (Publish/Save): Green fill, white text
- Secondary: Outlined green, green text
- Destructive: Red fill for delete actions
- Icon-only: Ghost style with hover background

### E. Interactions

**Micro-interactions**
- Table cell hover: 100ms scale(1.02) on shift cards
- Sidebar toggle: Icon rotation 180deg in 300ms
- Published badge: Subtle pulse animation on state change
- Drag preview: 80% opacity with slight rotation
- Filter chips: Slide in from right (200ms)

**Keyboard Navigation**
- Tab through table cells
- Arrow keys for cell navigation
- Ctrl+P to publish week
- Ctrl+S to save draft
- "/" to focus search

**Responsive Behavior**
- Desktop (lg): Full sidebar + table
- Tablet (md): Collapsed sidebar by default
- Mobile: Hidden sidebar (hamburger menu), stacked schedule cards

## Images
**No hero images required** - This is a utility application focused on data display and productivity. All visuals are functional (icons, status indicators, graphs if needed for analytics).

## Key Design Principles
1. **Information Hierarchy**: Week status → Shift table → Individual assignments
2. **Scannable Data**: Color coding, consistent spacing, clear typography
3. **Professional Credibility**: Restrained green accent, clean surfaces, purposeful interactions
4. **Efficiency First**: Minimal clicks to common actions, keyboard shortcuts, quick filters