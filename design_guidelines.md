# School Management System Design Guidelines

## Design Approach
**System-Based Approach**: Using Material Design principles for this utility-focused application that prioritizes efficiency, data management, and learnability for educational staff.

## Core Design Elements

### Color Palette
**Light Mode:**
- Primary: 219 91% 60% (Modern blue for trust and professionalism)
- Background: 0 0% 98% (Clean white base)
- Surface: 0 0% 100% (Pure white cards)
- Text Primary: 220 13% 18% (Dark gray for readability)
- Text Secondary: 220 9% 46% (Medium gray)
- Success: 142 76% 36% (Green for positive actions)
- Warning: 38 92% 50% (Orange for alerts)
- Error: 0 84% 60% (Red for errors)

**Dark Mode:**
- Primary: 219 91% 60% (Same blue for consistency)
- Background: 222 84% 5% (Deep dark blue-gray)
- Surface: 217 33% 17% (Elevated dark surfaces)
- Text Primary: 210 40% 98% (Near white)
- Text Secondary: 217 19% 73% (Light gray)

### Typography
- **Primary Font**: Inter (Google Fonts) - Clean, readable for data-heavy interfaces
- **Headers**: 600 weight, sizes from text-2xl to text-4xl
- **Body**: 400 weight, text-base and text-sm
- **Labels**: 500 weight, text-sm for form labels and table headers

### Layout System
**Spacing Units**: Consistent use of Tailwind units 2, 4, 6, and 8
- Tight spacing: p-2, m-2 for compact data displays
- Standard spacing: p-4, m-4 for general components
- Comfortable spacing: p-6, m-6 for section breaks
- Generous spacing: p-8, m-8 for major layout divisions

### Component Library

**Navigation:**
- Top navigation bar with school logo and user profile
- Sidebar navigation with collapsible sections for main modules
- Breadcrumb navigation for nested pages

**Dashboard Components:**
- Statistics cards with key metrics (total students, teachers, classes)
- Quick action buttons for common tasks
- Recent activity feed
- Calendar widget showing upcoming events

**Data Management:**
- Data tables with sorting, filtering, and pagination
- Form components with validation states
- Modal dialogs for add/edit operations
- Search bars with autocomplete functionality

**Academic Features:**
- Class schedule grid view
- Attendance tracking interface with status indicators
- Report card templates with grade displays
- Paper creation forms with question management

**Key Interactions:**
- Prominent "Add Student" button on dashboard and student listing
- Quick access toolbar for frequent actions
- Bulk selection for attendance and operations
- Expandable rows in tables for detailed information

### Visual Hierarchy
- Clear distinction between primary and secondary actions
- Consistent card-based layouts for content grouping
- Strategic use of color for status indicators (present/absent, grades, etc.)
- Generous whitespace to reduce cognitive load in data-heavy interfaces

### Responsive Design
- Mobile-first approach with collapsible sidebar on smaller screens
- Touch-friendly button sizes for tablet use
- Horizontal scrolling tables on mobile with fixed columns
- Simplified navigation patterns for mobile workflows

This design system prioritizes functionality and usability while maintaining a professional, trustworthy appearance suitable for educational institutions.