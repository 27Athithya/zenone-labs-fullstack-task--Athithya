# TaskFlow Frontend - Warm Earth Design System

A warm, grounded productivity and task-management application built with Next.js 15 and the TaskFlow Warm Earth design system.

## Features

- 🎨 **Warm Earth Design System** - Beautiful, calming color palette with terracotta accents
- 📊 **Dashboard** - Overview of tasks with KPI metrics and productivity charts
- ✅ **My Tasks** - Personal task list with filtering and status management
- 📋 **Kanban Board** - Visual workflow management with drag-and-drop
- 📅 **Calendar** - Schedule view for task deadlines
- 📈 **Analytics** - Track productivity metrics and performance
- ⚙️ **Settings** - User profile and preferences management

## Design System

### Color Palette

- **Primary**: Burnt terracotta (#9E4718) for primary actions
- **Secondary**: Warm amber (#825500) for in-progress states
- **Tertiary**: Olive sage (#365000) for completed milestones
- **Sidebar**: Deep espresso (#3B1F16) for navigation
- **Canvas**: Sunlit cream (#FCF6EF) for backgrounds

### Typography

- **Display & Headlines**: Jost (geometric, crisp)
- **Body & UI**: Instrument Sans (high legibility)
- **Mono**: Spline Sans Mono (shortcuts & identifiers)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Project Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── dashboard/         # Dashboard page
│   ├── my-tasks/          # Tasks list page
│   ├── kanban/            # Kanban board page
│   ├── calendar/          # Calendar page
│   ├── analytics/         # Analytics page
│   ├── settings/          # Settings page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home redirect
│   ├── globals.css        # Global styles
│   ├── error.tsx          # Error page
│   ├── loading.tsx        # Loading state
│   └── not-found.tsx      # 404 page
├── components/
│   └── layout/            # Layout components
│       ├── Sidebar.tsx    # Navigation sidebar
│       ├── Header.tsx     # Top header bar
│       └── WorkspaceLayout.tsx # Main layout wrapper
└── ...

```

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: Jost, Instrument Sans, Spline Sans Mono
- **Icons**: Material Symbols Outlined

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Design Guidelines

The application follows the TaskFlow Warm Earth design system:

- **Rounded corners**: 14-16px for cards, 10px for buttons
- **Spacing**: 4px/8px base rhythm with named gutters
- **Motion**: 120ms for state changes, 220ms for panel transitions
- **Elevation**: Subtle shadows with tonal contrast
- **Status colors**: Distinct badges for todo, progress, completed, overdue

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT
