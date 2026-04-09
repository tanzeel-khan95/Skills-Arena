# Skill-Arena: Complete Front-End Implementation Guide

**Version:** 1.0  
**Date:** April 2026  
**Status:** Ready for Development

---

## Table of Contents

1. [Technology Stack Overview](#technology-stack-overview)
2. [Project Structure](#project-structure)
3. [Design System & Tokens](#design-system--tokens)
4. [Component Library](#component-library)
5. [Page Specifications](#page-specifications)
6. [User Flow Implementations](#user-flow-implementations)
7. [Static Data Models](#static-data-models)
8. [Animation & Interaction Patterns](#animation--interaction-patterns)
9. [SEO Implementation](#seo-implementation)
10. [Performance Optimization](#performance-optimization)
11. [Accessibility Guidelines](#accessibility-guidelines)
12. [Build & Deployment](#build--deployment)

---

## 1. Technology Stack Overview

### Core Technologies

```json
{
  "framework": "Next.js 15.0+ (App Router)",
  "language": "TypeScript 5.3+",
  "styling": "Tailwind CSS 3.4+",
  "ui-library": "shadcn/ui (Radix UI primitives)",
  "state-management": "Zustand 4.5+ / React Context",
  "animations": "Framer Motion 11.0+",
  "code-editor": "Sandpack (CodeSandbox) / Monaco Editor",
  "visualizations": "D3.js 7.8+ / React Flow 11.10+",
  "forms": "React Hook Form 7.50+ / Zod validation",
  "icons": "Lucide React 0.344+",
  "fonts": {
    "sans": "Inter Variable",
    "mono": "JetBrains Mono",
    "display": "Cal Sans"
  }
}
```

### Package Dependencies

```json
{
  "dependencies": {
    "next": "^15.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "typescript": "^5.3.3",
    "tailwindcss": "^3.4.1",
    "framer-motion": "^11.0.0",
    "zustand": "^4.5.0",
    "@sandpack/react": "^2.13.5",
    "d3": "^7.8.5",
    "reactflow": "^11.10.4",
    "react-hook-form": "^7.50.0",
    "zod": "^3.22.4",
    "lucide-react": "^0.344.0",
    "@radix-ui/react-*": "latest",
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.2.1",
    "date-fns": "^3.3.1",
    "recharts": "^2.12.0"
  },
  "devDependencies": {
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/d3": "^7.4.3",
    "eslint": "^8",
    "prettier": "^3.2.5",
    "prettier-plugin-tailwindcss": "^0.5.11",
    "autoprefixer": "^10.4.17",
    "postcss": "^8.4.35"
  }
}
```

---

## 2. Project Structure

```
skill-arena/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Auth layout group
│   │   ├── login/
│   │   │   └── page.tsx
│   │   ├── signup/
│   │   │   └── page.tsx
│   │   └── layout.tsx
│   ├── (dashboard)/              # Dashboard layout group
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   ├── profile/
│   │   │   └── page.tsx
│   │   ├── settings/
│   │   │   └── page.tsx
│   │   └── layout.tsx
│   ├── (marketing)/              # Marketing layout group
│   │   ├── page.tsx              # Homepage
│   │   ├── about/
│   │   │   └── page.tsx
│   │   ├── pricing/
│   │   │   └── page.tsx
│   │   └── layout.tsx
│   ├── practice/                 # Challenge pages
│   │   ├── [category]/
│   │   │   ├── page.tsx          # Category listing
│   │   │   └── [slug]/
│   │   │       └── page.tsx      # Individual challenge
│   │   └── page.tsx              # All challenges
│   ├── learn/                    # Learning paths
│   │   ├── [topic]/
│   │   │   └── page.tsx
│   │   └── page.tsx
│   ├── sandbox/                  # AI/ML sandboxes
│   │   ├── [type]/
│   │   │   └── page.tsx
│   │   └── page.tsx
│   ├── leaderboard/
│   │   └── page.tsx
│   ├── api/                      # API routes
│   │   ├── auth/
│   │   ├── challenges/
│   │   ├── validate/
│   │   └── hints/
│   ├── layout.tsx                # Root layout
│   ├── globals.css
│   └── error.tsx
├── components/
│   ├── ui/                       # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   ├── dropdown-menu.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── tabs.tsx
│   │   ├── badge.tsx
│   │   ├── progress.tsx
│   │   ├── toast.tsx
│   │   ├── skeleton.tsx
│   │   ├── avatar.tsx
│   │   ├── select.tsx
│   │   └── tooltip.tsx
│   ├── layout/                   # Layout components
│   │   ├── navbar.tsx
│   │   ├── footer.tsx
│   │   ├── sidebar.tsx
│   │   └── mobile-menu.tsx
│   ├── marketing/                # Marketing components
│   │   ├── hero.tsx
│   │   ├── features.tsx
│   │   ├── testimonials.tsx
│   │   ├── cta.tsx
│   │   ├── stats.tsx
│   │   └── pricing-cards.tsx
│   ├── dashboard/                # Dashboard components
│   │   ├── stats-overview.tsx
│   │   ├── activity-feed.tsx
│   │   ├── progress-chart.tsx
│   │   ├── streak-calendar.tsx
│   │   └── skill-tree.tsx
│   ├── challenge/                # Challenge components
│   │   ├── challenge-header.tsx
│   │   ├── challenge-description.tsx
│   │   ├── code-editor.tsx
│   │   ├── test-results.tsx
│   │   ├── hint-panel.tsx
│   │   ├── solution-viewer.tsx
│   │   ├── visualization-canvas.tsx
│   │   └── metrics-dashboard.tsx
│   ├── sandbox/                  # Sandbox components
│   │   ├── visual-builder.tsx
│   │   ├── component-palette.tsx
│   │   ├── config-panel.tsx
│   │   └── output-preview.tsx
│   ├── shared/                   # Shared components
│   │   ├── loading-state.tsx
│   │   ├── empty-state.tsx
│   │   ├── error-boundary.tsx
│   │   ├── page-header.tsx
│   │   ├── search-bar.tsx
│   │   ├── filter-bar.tsx
│   │   └── pagination.tsx
│   └── animations/               # Animation components
│       ├── fade-in.tsx
│       ├── slide-up.tsx
│       └── stagger-children.tsx
├── lib/
│   ├── utils.ts                  # Utility functions
│   ├── constants.ts              # Constants
│   ├── validators.ts             # Zod schemas
│   └── hooks/                    # Custom hooks
│       ├── use-local-storage.ts
│       ├── use-media-query.ts
│       ├── use-debounce.ts
│       └── use-intersection.ts
├── stores/
│   ├── auth-store.ts
│   ├── challenge-store.ts
│   └── ui-store.ts
├── data/
│   ├── challenges.ts             # Static challenge data
│   ├── patterns.ts               # DSA patterns
│   ├── testimonials.ts
│   └── pricing.ts
├── types/
│   ├── challenge.ts
│   ├── user.ts
│   └── api.ts
├── styles/
│   └── code-themes.css           # Code editor themes
├── public/
│   ├── images/
│   ├── icons/
│   └── og/                       # Open Graph images
├── tailwind.config.ts
├── next.config.js
├── tsconfig.json
└── package.json
```

---

## 3. Design System & Tokens

### Color Palette

```typescript
// tailwind.config.ts
const colors = {
  // Brand Colors
  primary: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    200: '#bae6fd',
    300: '#7dd3fc',
    400: '#38bdf8',
    500: '#0ea5e9', // Main brand color
    600: '#0284c7',
    700: '#0369a1',
    800: '#075985',
    900: '#0c4a6e',
  },
  
  // Semantic Colors
  success: {
    50: '#f0fdf4',
    500: '#22c55e',
    700: '#15803d',
  },
  
  warning: {
    50: '#fffbeb',
    500: '#f59e0b',
    700: '#b45309',
  },
  
  error: {
    50: '#fef2f2',
    500: '#ef4444',
    700: '#b91c1c',
  },
  
  // Neutral (Dark Theme Optimized)
  neutral: {
    50: '#fafafa',
    100: '#f5f5f5',
    200: '#e5e5e5',
    300: '#d4d4d4',
    400: '#a3a3a3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#262626',
    900: '#171717',
    950: '#0a0a0a',
  },
  
  // Code Editor Colors
  code: {
    bg: '#1e1e1e',
    bgLight: '#252526',
    text: '#d4d4d4',
    comment: '#6a9955',
    keyword: '#569cd6',
    string: '#ce9178',
    function: '#dcdcaa',
    variable: '#9cdcfe',
    number: '#b5cea8',
  },
  
  // Difficulty Colors
  difficulty: {
    easy: '#22c55e',
    medium: '#f59e0b',
    hard: '#ef4444',
  },
}

export default colors;
```

### Typography System

```typescript
// Typography scale
const typography = {
  fonts: {
    sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
    mono: ['var(--font-jetbrains-mono)', 'monospace'],
    display: ['var(--font-cal-sans)', 'system-ui', 'sans-serif'],
  },
  
  fontSize: {
    xs: ['0.75rem', { lineHeight: '1rem' }],      // 12px
    sm: ['0.875rem', { lineHeight: '1.25rem' }],  // 14px
    base: ['1rem', { lineHeight: '1.5rem' }],     // 16px
    lg: ['1.125rem', { lineHeight: '1.75rem' }],  // 18px
    xl: ['1.25rem', { lineHeight: '1.75rem' }],   // 20px
    '2xl': ['1.5rem', { lineHeight: '2rem' }],    // 24px
    '3xl': ['1.875rem', { lineHeight: '2.25rem' }], // 30px
    '4xl': ['2.25rem', { lineHeight: '2.5rem' }],   // 36px
    '5xl': ['3rem', { lineHeight: '1' }],           // 48px
    '6xl': ['3.75rem', { lineHeight: '1' }],        // 60px
  },
  
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
  },
}
```

### Spacing System

```typescript
// 4px base unit
const spacing = {
  0: '0px',
  1: '0.25rem',  // 4px
  2: '0.5rem',   // 8px
  3: '0.75rem',  // 12px
  4: '1rem',     // 16px
  5: '1.25rem',  // 20px
  6: '1.5rem',   // 24px
  8: '2rem',     // 32px
  10: '2.5rem',  // 40px
  12: '3rem',    // 48px
  16: '4rem',    // 64px
  20: '5rem',    // 80px
  24: '6rem',    // 96px
}
```

### Border Radius

```typescript
const borderRadius = {
  none: '0',
  sm: '0.25rem',    // 4px
  DEFAULT: '0.5rem', // 8px
  md: '0.75rem',    // 12px
  lg: '1rem',       // 16px
  xl: '1.5rem',     // 24px
  '2xl': '2rem',    // 32px
  full: '9999px',
}
```

### Shadows

```typescript
const boxShadow = {
  sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  DEFAULT: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
  inner: 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
  glow: '0 0 20px rgb(14 165 233 / 0.5)',
}
```

### Animation Durations

```typescript
const transitionDuration = {
  75: '75ms',
  100: '100ms',
  150: '150ms',
  200: '200ms',
  300: '300ms',
  500: '500ms',
  700: '700ms',
  1000: '1000ms',
}

const transitionTimingFunction = {
  DEFAULT: 'cubic-bezier(0.4, 0, 0.2, 1)',
  linear: 'linear',
  in: 'cubic-bezier(0.4, 0, 1, 1)',
  out: 'cubic-bezier(0, 0, 0.2, 1)',
  'in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
  bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
}
```

---

## 4. Component Library

### Base Components (shadcn/ui)

#### Button Component

```typescript
// components/ui/button.tsx
import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary-600 text-white shadow hover:bg-primary-700 active:scale-95",
        destructive: "bg-error-600 text-white shadow-sm hover:bg-error-700",
        outline: "border border-neutral-300 bg-transparent shadow-sm hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800",
        secondary: "bg-neutral-200 text-neutral-900 shadow-sm hover:bg-neutral-300 dark:bg-neutral-700 dark:text-neutral-100 dark:hover:bg-neutral-600",
        ghost: "hover:bg-neutral-100 dark:hover:bg-neutral-800",
        link: "text-primary-600 underline-offset-4 hover:underline",
        success: "bg-success-600 text-white shadow hover:bg-success-700",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-12 rounded-lg px-8",
        xl: "h-14 rounded-xl px-10 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  loading?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, loading, children, disabled, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={disabled || loading}
        {...props}
      >
        {loading && (
          <svg className="h-4 w-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        )}
        {children}
      </Comp>
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
```

#### Card Component

```typescript
// components/ui/card.tsx
import * as React from "react"
import { cn } from "@/lib/utils"

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-xl border border-neutral-200 bg-white text-neutral-950 shadow-sm transition-shadow hover:shadow-md dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-50",
      className
    )}
    {...props}
  />
))
Card.displayName = "Card"

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
))
CardHeader.displayName = "CardHeader"

const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn("text-2xl font-semibold leading-none tracking-tight", className)}
    {...props}
  />
))
CardTitle.displayName = "CardTitle"

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-neutral-500 dark:text-neutral-400", className)}
    {...props}
  />
))
CardDescription.displayName = "CardDescription"

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
))
CardContent.displayName = "CardContent"

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-6 pt-0", className)}
    {...props}
  />
))
CardFooter.displayName = "CardFooter"

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent }
```

#### Badge Component

```typescript
// components/ui/badge.tsx
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary-600 text-white shadow hover:bg-primary-700",
        secondary: "border-transparent bg-neutral-200 text-neutral-900 hover:bg-neutral-300 dark:bg-neutral-700 dark:text-neutral-100",
        destructive: "border-transparent bg-error-600 text-white shadow hover:bg-error-700",
        outline: "text-neutral-900 dark:text-neutral-100",
        success: "border-transparent bg-success-600 text-white shadow",
        warning: "border-transparent bg-warning-600 text-white shadow",
        easy: "border-transparent bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-400",
        medium: "border-transparent bg-warning-100 text-warning-700 dark:bg-warning-900/30 dark:text-warning-400",
        hard: "border-transparent bg-error-100 text-error-700 dark:bg-error-900/30 dark:text-error-400",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
```

#### Progress Component

```typescript
// components/ui/progress.tsx
import * as React from "react"
import * as ProgressPrimitive from "@radix-ui/react-progress"
import { cn } from "@/lib/utils"

const Progress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root> & {
    indicatorClassName?: string
  }
>(({ className, value, indicatorClassName, ...props }, ref) => (
  <ProgressPrimitive.Root
    ref={ref}
    className={cn(
      "relative h-2 w-full overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-800",
      className
    )}
    {...props}
  >
    <ProgressPrimitive.Indicator
      className={cn(
        "h-full w-full flex-1 bg-primary-600 transition-all duration-500 ease-out",
        indicatorClassName
      )}
      style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
    />
  </ProgressPrimitive.Root>
))
Progress.displayName = ProgressPrimitive.Root.displayName

export { Progress }
```

### Layout Components

#### Navbar Component

```typescript
// components/layout/navbar.tsx
'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { 
  Menu, X, Code2, User, LogOut, Settings, 
  Trophy, BookOpen, Layout 
} from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const navLinks = [
  { href: '/practice', label: 'Practice', icon: Code2 },
  { href: '/learn', label: 'Learn', icon: BookOpen },
  { href: '/sandbox', label: 'Sandbox', icon: Layout },
  { href: '/leaderboard', label: 'Leaderboard', icon: Trophy },
]

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const isAuthenticated = true // Replace with actual auth state

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-neutral-200 bg-white/80 backdrop-blur-lg dark:border-neutral-800 dark:bg-neutral-950/80">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 text-white">
              <Code2 className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold text-neutral-900 dark:text-white">
              Skill-Arena
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-1">
            {navLinks.map((link) => {
              const Icon = link.icon
              const isActive = pathname.startsWith(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "flex items-center space-x-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400"
                      : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span>{link.label}</span>
                </Link>
              )
            })}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex md:items-center md:space-x-3">
            {isAuthenticated ? (
              <>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/pricing">
                    Upgrade to Pro
                  </Link>
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="rounded-full">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src="/avatars/user.jpg" />
                        <AvatarFallback>JD</AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium">John Doe</p>
                        <p className="text-xs text-neutral-500">john@example.com</p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard" className="cursor-pointer">
                        <User className="mr-2 h-4 w-4" />
                        Dashboard
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/settings" className="cursor-pointer">
                        <Settings className="mr-2 h-4 w-4" />
                        Settings
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="cursor-pointer text-error-600">
                      <LogOut className="mr-2 h-4 w-4" />
                      Log out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <>
                <Button variant="ghost" asChild>
                  <Link href="/login">Log in</Link>
                </Button>
                <Button asChild>
                  <Link href="/signup">Sign up</Link>
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="border-t border-neutral-200 py-4 dark:border-neutral-800 md:hidden">
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => {
                const Icon = link.icon
                const isActive = pathname.startsWith(link.href)
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "flex items-center space-x-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400"
                        : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100"
                    )}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{link.label}</span>
                  </Link>
                )
              })}
              <div className="border-t border-neutral-200 pt-4 dark:border-neutral-800">
                {isAuthenticated ? (
                  <>
                    <Button variant="outline" className="w-full" asChild>
                      <Link href="/dashboard">Dashboard</Link>
                    </Button>
                    <Button variant="ghost" className="mt-2 w-full">
                      Log out
                    </Button>
                  </>
                ) : (
                  <>
                    <Button variant="outline" className="w-full" asChild>
                      <Link href="/login">Log in</Link>
                    </Button>
                    <Button className="mt-2 w-full" asChild>
                      <Link href="/signup">Sign up</Link>
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
```

#### Footer Component

```typescript
// components/layout/footer.tsx
import React from 'react'
import Link from 'next/link'
import { Code2, Github, Twitter, Linkedin, Mail } from 'lucide-react'

const footerLinks = {
  product: [
    { label: 'Practice', href: '/practice' },
    { label: 'Learn', href: '/learn' },
    { label: 'Sandbox', href: '/sandbox' },
    { label: 'Leaderboard', href: '/leaderboard' },
    { label: 'Pricing', href: '/pricing' },
  ],
  company: [
    { label: 'About', href: '/about' },
    { label: 'Blog', href: '/blog' },
    { label: 'Careers', href: '/careers' },
    { label: 'Contact', href: '/contact' },
  ],
  resources: [
    { label: 'Documentation', href: '/docs' },
    { label: 'Guides', href: '/guides' },
    { label: 'API Reference', href: '/api-docs' },
    { label: 'Community', href: '/community' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Cookie Policy', href: '/cookies' },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 text-white">
                <Code2 className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold text-neutral-900 dark:text-white">
                Skill-Arena
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-neutral-600 dark:text-neutral-400">
              Transform passive learning into active mastery through interactive sandboxes and real-time feedback.
            </p>
            <div className="mt-6 flex space-x-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="mailto:hello@skill-arena.com"
                className="text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-neutral-900 dark:text-white">
              Product
            </h3>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-neutral-600 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-neutral-900 dark:text-white">
              Company
            </h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-neutral-600 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-neutral-900 dark:text-white">
              Resources
            </h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-neutral-600 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-neutral-200 pt-8 dark:border-neutral-800">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              © {new Date().getFullYear()} Skill-Arena. All rights reserved.
            </p>
            <div className="flex space-x-6">
              {footerLinks.legal.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-neutral-600 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
```

---

## 5. Page Specifications

### Homepage (Marketing)

```typescript
// app/(marketing)/page.tsx
import { Hero } from '@/components/marketing/hero'
import { Features } from '@/components/marketing/features'
import { Stats } from '@/components/marketing/stats'
import { HowItWorks } from '@/components/marketing/how-it-works'
import { Testimonials } from '@/components/marketing/testimonials'
import { PricingSection } from '@/components/marketing/pricing-section'
import { CTA } from '@/components/marketing/cta'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Stats />
      <Features />
      <HowItWorks />
      <Testimonials />
      <PricingSection />
      <CTA />
    </main>
  )
}
```

#### Hero Section

```typescript
// components/marketing/hero.tsx
'use client'

import React from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, Play, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-neutral-50 to-white dark:from-neutral-950 dark:to-neutral-900">
      {/* Background Pattern */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 -z-10 -translate-x-1/2 blur-3xl xl:-top-6" aria-hidden="true">
          <div
            className="aspect-[1155/678] w-[72.1875rem] bg-gradient-to-tr from-primary-200 to-primary-400 opacity-30"
            style={{
              clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
            }}
          />
        </div>
      </div>

      <div className="container mx-auto px-4 py-24 sm:py-32">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center space-x-2 rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-sm font-medium text-primary-700 dark:border-primary-900 dark:bg-primary-900/30 dark:text-primary-400">
              <Sparkles className="h-4 w-4" />
              <span>Transform passive learning into active mastery</span>
            </div>
          </motion.div>

          {/* Heading */}
          <motion.h1
            className="mt-8 text-5xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-6xl lg:text-7xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Master skills through
            <span className="bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
              {' '}interactive sandboxes
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            className="mt-6 text-lg leading-8 text-neutral-600 dark:text-neutral-400 sm:text-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Stop watching tutorials. Start building. Skill-Arena provides hands-on coding challenges,
            real-time algorithm visualizations, and AI-powered hints to accelerate your learning.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Button size="xl" asChild>
              <Link href="/signup">
                Start learning for free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="xl" variant="outline" asChild>
              <Link href="#demo">
                <Play className="mr-2 h-5 w-5" />
                Watch demo
              </Link>
            </Button>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            className="mt-12 flex flex-col items-center justify-center gap-8 text-sm text-neutral-600 dark:text-neutral-400 sm:flex-row"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="flex items-center space-x-2">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-8 w-8 rounded-full border-2 border-white bg-neutral-200 dark:border-neutral-900 dark:bg-neutral-700"
                  />
                ))}
              </div>
              <span>Join 50,000+ learners</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="flex text-yellow-500">
                {[1, 2, 3, 4, 5].map((i) => (
                  <svg key={i} className="h-5 w-5 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span>4.9/5 rating</span>
            </div>
            <span>Free tier • No credit card required</span>
          </motion.div>
        </div>

        {/* Hero Image/Demo */}
        <motion.div
          className="mt-16 sm:mt-24"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <div className="relative mx-auto max-w-5xl">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-primary-500 to-primary-600 opacity-20 blur-2xl" />
            <div className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xl dark:border-neutral-800 dark:bg-neutral-900">
              <div className="aspect-video bg-gradient-to-br from-neutral-100 to-neutral-200 dark:from-neutral-800 dark:to-neutral-900">
                {/* Placeholder for demo video or screenshot */}
                <div className="flex h-full items-center justify-center">
                  <div className="text-center">
                    <Play className="mx-auto h-20 w-20 text-neutral-400" />
                    <p className="mt-4 text-neutral-500">Interactive Demo</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
```

#### Stats Section

```typescript
// components/marketing/stats.tsx
'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Users, BookOpen, Award, TrendingUp } from 'lucide-react'

const stats = [
  {
    label: 'Active Learners',
    value: '50K+',
    icon: Users,
    description: 'Building skills daily',
  },
  {
    label: 'Challenges',
    value: '300+',
    icon: BookOpen,
    description: 'Across DSA & AI/ML',
  },
  {
    label: 'Completion Rate',
    value: '68%',
    icon: Award,
    description: 'vs 15% industry avg',
  },
  {
    label: 'Avg. Improvement',
    value: '3.2x',
    icon: TrendingUp,
    description: 'Faster skill mastery',
  },
]

export function Stats() {
  return (
    <section className="border-y border-neutral-200 bg-white py-16 dark:border-neutral-800 dark:bg-neutral-950 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100 dark:bg-primary-900/30">
                  <Icon className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                </div>
                <div className="text-4xl font-bold text-neutral-900 dark:text-white">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm font-semibold text-neutral-900 dark:text-white">
                  {stat.label}
                </div>
                <div className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                  {stat.description}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
```

#### Features Section

```typescript
// components/marketing/features.tsx
'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { 
  Code2, Eye, Zap, Brain, Trophy, Share2,
  Layers, Cpu, BarChart, Globe 
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const features = [
  {
    icon: Code2,
    title: 'Interactive Code Editor',
    description: 'Write and execute code directly in your browser with syntax highlighting, autocomplete, and instant feedback.',
  },
  {
    icon: Eye,
    title: 'Algorithm Visualizations',
    description: 'Watch your code execute step-by-step with beautiful D3.js visualizations that make complex algorithms intuitive.',
  },
  {
    icon: Brain,
    title: 'AI-Powered Hints',
    description: 'Get intelligent, context-aware hints that guide you toward the solution without giving away the answer.',
  },
  {
    icon: Zap,
    title: 'Real-Time Performance',
    description: 'See time and space complexity metrics instantly as you write code, with comparisons to optimal solutions.',
  },
  {
    icon: Trophy,
    title: 'Gamified Progress',
    description: 'Earn XP, level up, maintain streaks, and unlock achievements as you master new patterns and skills.',
  },
  {
    icon: Share2,
    title: 'Social Sharing',
    description: 'Generate beautiful success cards to share your achievements on LinkedIn, Twitter, and other platforms.',
  },
  {
    icon: Layers,
    title: 'Visual System Design',
    description: 'Drag-and-drop interface for designing RAG pipelines, microservices, and distributed systems.',
  },
  {
    icon: Cpu,
    title: 'Client-Side AI',
    description: 'AI models run entirely in your browser using WebGPU - zero API costs, 100% private, works offline.',
  },
  {
    icon: BarChart,
    title: 'Analytics Dashboard',
    description: 'Track your learning journey with detailed insights on strengths, weaknesses, and recommended next steps.',
  },
  {
    icon: Globe,
    title: 'Pattern-Based Learning',
    description: 'Master the 12 core DSA patterns that cover 87% of FAANG interview questions.',
  },
]

export function Features() {
  return (
    <section className="bg-neutral-50 py-24 dark:bg-neutral-900 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <motion.h2
            className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Everything you need to master technical skills
          </motion.h2>
          <motion.p
            className="mt-4 text-lg text-neutral-600 dark:text-neutral-400"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            From interactive coding environments to AI-powered guidance,
            we've built the most comprehensive platform for hands-on learning.
          </motion.p>
        </div>

        <div className="mx-auto mt-16 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <Card className="h-full transition-all hover:shadow-lg">
                  <CardHeader>
                    <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary-100 dark:bg-primary-900/30">
                      <Icon className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
```

### Practice Challenges Page

```typescript
// app/practice/page.tsx
'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, Filter, ArrowRight, CheckCircle, Circle } from 'lucide-react'
import Link from 'next/link'
import { challenges } from '@/data/challenges'

export default function PracticePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDifficulty, setSelectedDifficulty] = useState<string | null>(null)
  const [selectedPattern, setSelectedPattern] = useState<string | null>(null)

  const filteredChallenges = challenges.filter((challenge) => {
    const matchesSearch = challenge.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesDifficulty = !selectedDifficulty || challenge.difficulty === selectedDifficulty
    const matchesPattern = !selectedPattern || challenge.pattern === selectedPattern
    return matchesSearch && matchesDifficulty && matchesPattern
  })

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-neutral-900 dark:text-white">
          Practice Challenges
        </h1>
        <p className="mt-2 text-lg text-neutral-600 dark:text-neutral-400">
          Master DSA patterns through hands-on coding challenges
        </p>
      </div>

      {/* Filters */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-400" />
          <Input
            placeholder="Search challenges..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="outline" className="sm:w-auto">
          <Filter className="mr-2 h-4 w-4" />
          Filters
        </Button>
      </div>

      {/* Challenge Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredChallenges.map((challenge) => (
          <Card key={challenge.id} className="flex flex-col">
            <CardHeader>
              <div className="mb-2 flex items-start justify-between">
                <Badge
                  variant={
                    challenge.difficulty === 'easy'
                      ? 'easy'
                      : challenge.difficulty === 'medium'
                      ? 'medium'
                      : 'hard'
                  }
                >
                  {challenge.difficulty}
                </Badge>
                {challenge.completed ? (
                  <CheckCircle className="h-5 w-5 text-success-600" />
                ) : (
                  <Circle className="h-5 w-5 text-neutral-300" />
                )}
              </div>
              <CardTitle className="text-xl">{challenge.title}</CardTitle>
              <CardDescription>{challenge.pattern}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <p className="mb-4 text-sm text-neutral-600 dark:text-neutral-400">
                {challenge.description}
              </p>
              <div className="mt-auto flex items-center justify-between">
                <div className="flex items-center space-x-4 text-xs text-neutral-500">
                  <span>{challenge.acceptanceRate}% Solved</span>
                  <span>•</span>
                  <span>{challenge.attempts} attempts</span>
                </div>
                <Button variant="ghost" size="sm" asChild>
                  <Link href={`/practice/${challenge.category}/${challenge.slug}`}>
                    Solve
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
```

### Individual Challenge Page

```typescript
// app/practice/[category]/[slug]/page.tsx
'use client'

import React, { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Play, RotateCcw, Lightbulb, Eye, Share2, CheckCircle } from 'lucide-react'
import { ChallengeDescription } from '@/components/challenge/challenge-description'
import { CodeEditor } from '@/components/challenge/code-editor'
import { TestResults } from '@/components/challenge/test-results'
import { HintPanel } from '@/components/challenge/hint-panel'
import { VisualizationCanvas } from '@/components/challenge/visualization-canvas'
import { MetricsDashboard } from '@/components/challenge/metrics-dashboard'

export default function ChallengePage() {
  const [activeTab, setActiveTab] = useState('description')
  const [code, setCode] = useState('// Write your solution here')
  const [showHints, setShowHints] = useState(false)
  const [showVisualization, setShowVisualization] = useState(false)

  const handleRunCode = () => {
    // Run code logic
    console.log('Running code...')
  }

  const handleSubmit = () => {
    // Submit code logic
    console.log('Submitting code...')
  }

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col">
      {/* Header */}
      <div className="border-b border-neutral-200 bg-white px-6 py-4 dark:border-neutral-800 dark:bg-neutral-950">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-xl font-bold text-neutral-900 dark:text-white">
              Two Sum
            </h1>
            <Badge variant="easy">Easy</Badge>
            <Badge variant="secondary">Array</Badge>
            <Badge variant="secondary">Hash Table</Badge>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm">
              <Share2 className="mr-2 h-4 w-4" />
              Share
            </Button>
            <Button variant="ghost" size="sm">
              <CheckCircle className="mr-2 h-4 w-4" />
              Mark Complete
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Panel - Description */}
        <div className="w-1/2 overflow-y-auto border-r border-neutral-200 dark:border-neutral-800">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full">
            <div className="border-b border-neutral-200 px-6 dark:border-neutral-800">
              <TabsList className="h-12">
                <TabsTrigger value="description">Description</TabsTrigger>
                <TabsTrigger value="hints">Hints</TabsTrigger>
                <TabsTrigger value="solution">Solution</TabsTrigger>
                <TabsTrigger value="discuss">Discuss</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="description" className="p-6">
              <ChallengeDescription />
            </TabsContent>

            <TabsContent value="hints" className="p-6">
              <HintPanel />
            </TabsContent>

            <TabsContent value="solution" className="p-6">
              <div className="prose dark:prose-invert">
                <h3>Optimal Solution</h3>
                <p>The solution will be revealed after you attempt the problem.</p>
              </div>
            </TabsContent>

            <TabsContent value="discuss" className="p-6">
              <div className="text-center text-neutral-500">
                Discussion forum coming soon
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Panel - Code Editor */}
        <div className="flex w-1/2 flex-col">
          <div className="border-b border-neutral-200 px-6 py-3 dark:border-neutral-800">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <select className="rounded-md border border-neutral-300 bg-white px-3 py-1.5 text-sm dark:border-neutral-700 dark:bg-neutral-900">
                  <option>JavaScript</option>
                  <option>Python</option>
                  <option>TypeScript</option>
                </select>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowVisualization(!showVisualization)}
                >
                  <Eye className="mr-2 h-4 w-4" />
                  Visualize
                </Button>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm">
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Reset
                </Button>
                <Button variant="outline" size="sm" onClick={handleRunCode}>
                  <Play className="mr-2 h-4 w-4" />
                  Run
                </Button>
                <Button size="sm" onClick={handleSubmit}>
                  Submit
                </Button>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-hidden">
            <CodeEditor code={code} onChange={setCode} />
          </div>

          {showVisualization && (
            <div className="h-1/3 border-t border-neutral-200 dark:border-neutral-800">
              <VisualizationCanvas />
            </div>
          )}

          <div className="border-t border-neutral-200 dark:border-neutral-800">
            <Tabs defaultValue="testcases">
              <div className="border-b border-neutral-200 px-6 dark:border-neutral-800">
                <TabsList className="h-10">
                  <TabsTrigger value="testcases">Test Cases</TabsTrigger>
                  <TabsTrigger value="results">Results</TabsTrigger>
                  <TabsTrigger value="metrics">Metrics</TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="testcases" className="p-4">
                <div className="space-y-2">
                  <div className="rounded-lg border border-neutral-200 p-3 dark:border-neutral-800">
                    <div className="mb-1 text-xs font-medium text-neutral-500">Input:</div>
                    <code className="text-sm">nums = [2,7,11,15], target = 9</code>
                    <div className="mb-1 mt-2 text-xs font-medium text-neutral-500">Expected:</div>
                    <code className="text-sm">[0,1]</code>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="results" className="p-4">
                <TestResults />
              </TabsContent>

              <TabsContent value="metrics" className="p-4">
                <MetricsDashboard />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}
```

### Dashboard Page

```typescript
// app/(dashboard)/dashboard/page.tsx
'use client'

import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  Trophy, Target, Flame, TrendingUp, 
  Code, BookOpen, Calendar, ArrowRight 
} from 'lucide-react'
import Link from 'next/link'
import { ActivityFeed } from '@/components/dashboard/activity-feed'
import { ProgressChart } from '@/components/dashboard/progress-chart'
import { StreakCalendar } from '@/components/dashboard/streak-calendar'
import { SkillTree } from '@/components/dashboard/skill-tree'

export default function DashboardPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-neutral-900 dark:text-white">
          Welcome back, John!
        </h1>
        <p className="mt-2 text-lg text-neutral-600 dark:text-neutral-400">
          Let's continue your learning journey
        </p>
      </div>

      {/* Stats Grid */}
      <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total XP</CardTitle>
            <Trophy className="h-4 w-4 text-primary-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12,450</div>
            <p className="text-xs text-neutral-500">
              Level 15 • 550 XP to Level 16
            </p>
            <Progress value={73} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Challenges Solved</CardTitle>
            <Target className="h-4 w-4 text-success-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">87 / 300</div>
            <p className="text-xs text-neutral-500">
              29% completion rate
            </p>
            <Progress value={29} className="mt-2" indicatorClassName="bg-success-600" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
            <Flame className="h-4 w-4 text-warning-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">23 days</div>
            <p className="text-xs text-neutral-500">
              Best: 45 days
            </p>
            <div className="mt-2 text-xs text-warning-600">
              🔥 Keep going! Just 2 days to your next milestone
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Week</CardTitle>
            <TrendingUp className="h-4 w-4 text-primary-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12 hours</div>
            <p className="text-xs text-neutral-500">
              +3.2 hours from last week
            </p>
            <div className="mt-2 flex items-center text-xs text-success-600">
              <TrendingUp className="mr-1 h-3 w-3" />
              +36% increase
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column */}
        <div className="space-y-6 lg:col-span-2">
          {/* Continue Learning */}
          <Card>
            <CardHeader>
              <CardTitle>Continue Learning</CardTitle>
              <CardDescription>Pick up where you left off</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start space-x-4 rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-100 dark:bg-primary-900/30">
                    <Code className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold text-neutral-900 dark:text-white">
                        Longest Substring Without Repeating
                      </h4>
                      <Badge variant="medium">Medium</Badge>
                    </div>
                    <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                      Sliding Window Pattern • 67% complete
                    </p>
                    <div className="mt-3 flex items-center justify-between">
                      <Progress value={67} className="w-full max-w-xs" />
                      <Button size="sm" asChild>
                        <Link href="/practice/arrays/longest-substring">
                          Continue
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Progress Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Learning Progress</CardTitle>
              <CardDescription>Your activity over the past 30 days</CardDescription>
            </CardHeader>
            <CardContent>
              <ProgressChart />
            </CardContent>
          </Card>

          {/* Skill Tree */}
          <Card>
            <CardHeader>
              <CardTitle>DSA Pattern Mastery</CardTitle>
              <CardDescription>Track your progress across core patterns</CardDescription>
            </CardHeader>
            <CardContent>
              <SkillTree />
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Streak Calendar */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Flame className="h-5 w-5 text-warning-600" />
                <span>Activity Streak</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <StreakCalendar />
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <ActivityFeed />
            </CardContent>
          </Card>

          {/* Recommended Next */}
          <Card>
            <CardHeader>
              <CardTitle>Recommended Next</CardTitle>
              <CardDescription>Based on your progress</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Link
                  href="/practice/arrays/product-except-self"
                  className="block rounded-lg border border-neutral-200 p-3 transition-colors hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-900"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-neutral-900 dark:text-white">
                      Product of Array Except Self
                    </span>
                    <Badge variant="medium">Medium</Badge>
                  </div>
                  <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">
                    Arrays & Prefix Sum
                  </p>
                </Link>
                <Link
                  href="/practice/trees/validate-bst"
                  className="block rounded-lg border border-neutral-200 p-3 transition-colors hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-900"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-neutral-900 dark:text-white">
                      Validate Binary Search Tree
                    </span>
                    <Badge variant="medium">Medium</Badge>
                  </div>
                  <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">
                    Trees & DFS
                  </p>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
```

---

## 6. User Flow Implementations

### Flow 1: New User Onboarding

```typescript
// app/(auth)/signup/page.tsx
'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Github, Mail, Code2 } from 'lucide-react'

export default function SignUpPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    // Signup logic
    setTimeout(() => {
      router.push('/onboarding')
    }, 1500)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-50 px-4 dark:bg-neutral-950">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 text-white">
            <Code2 className="h-6 w-6" />
          </div>
          <CardTitle className="text-2xl">Create your account</CardTitle>
          <CardDescription>
            Start your learning journey today - it's free!
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* OAuth Buttons */}
            <Button variant="outline" className="w-full" type="button">
              <Github className="mr-2 h-5 w-5" />
              Continue with GitHub
            </Button>
            <Button variant="outline" className="w-full" type="button">
              <Mail className="mr-2 h-5 w-5" />
              Continue with Google
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-neutral-200 dark:border-neutral-800" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-neutral-500 dark:bg-neutral-950">
                  Or continue with email
                </span>
              </div>
            </div>

            {/* Email Form */}
            <form onSubmit={handleSignUp} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" className="w-full" loading={loading}>
                Create account
              </Button>
            </form>

            <p className="text-center text-sm text-neutral-500">
              Already have an account?{' '}
              <Link href="/login" className="text-primary-600 hover:underline">
                Log in
              </Link>
            </p>

            <p className="text-center text-xs text-neutral-500">
              By signing up, you agree to our{' '}
              <Link href="/terms" className="underline">
                Terms
              </Link>{' '}
              and{' '}
              <Link href="/privacy" className="underline">
                Privacy Policy
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
```

### Flow 2: Solving a Challenge

```typescript
// This flow is implemented across multiple components in the challenge page
// The state management would look like this:

// stores/challenge-store.ts
import { create } from 'zustand'

interface TestCase {
  id: string
  input: any
  expected: any
  actual?: any
  passed?: boolean
}

interface ChallengeState {
  code: string
  language: 'javascript' | 'python' | 'typescript'
  testCases: TestCase[]
  isRunning: boolean
  showHints: boolean
  hintsUsed: number
  submissionHistory: any[]
  
  setCode: (code: string) => void
  setLanguage: (language: string) => void
  runCode: () => Promise<void>
  submitCode: () => Promise<void>
  resetCode: () => void
  showHint: () => void
}

export const useChallengeStore = create<ChallengeState>((set, get) => ({
  code: '',
  language: 'javascript',
  testCases: [],
  isRunning: false,
  showHints: false,
  hintsUsed: 0,
  submissionHistory: [],
  
  setCode: (code) => set({ code }),
  setLanguage: (language: any) => set({ language }),
  
  runCode: async () => {
    set({ isRunning: true })
    // Run code logic
    await new Promise(resolve => setTimeout(resolve, 1000))
    set({ isRunning: false })
  },
  
  submitCode: async () => {
    set({ isRunning: true })
    // Submit code logic
    await new Promise(resolve => setTimeout(resolve, 1500))
    set({ isRunning: false })
  },
  
  resetCode: () => {
    set({ code: '// Write your solution here' })
  },
  
  showHint: () => {
    const { hintsUsed } = get()
    set({ showHints: true, hintsUsed: hintsUsed + 1 })
  },
}))
```

### Flow 3: Earning and Sharing Achievement

```typescript
// components/shared/achievement-modal.tsx
'use client'

import React, { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Trophy, Share2, Download, Twitter, Linkedin } from 'lucide-react'
import confetti from 'canvas-confetti'

interface AchievementModalProps {
  isOpen: boolean
  onClose: () => void
  achievement: {
    title: string
    description: string
    xpEarned: number
    icon: string
  }
}

export function AchievementModal({ isOpen, onClose, achievement }: AchievementModalProps) {
  React.useEffect(() => {
    if (isOpen) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      })
    }
  }, [isOpen])

  const shareOnTwitter = () => {
    const text = `I just completed "${achievement.title}" on Skill-Arena! 🎉`
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent('https://skill-arena.com')}`
    window.open(url, '_blank')
  }

  const shareOnLinkedIn = () => {
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent('https://skill-arena.com')}`
    window.open(url, '_blank')
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center">
            <div className="mb-4 flex justify-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600">
                <Trophy className="h-10 w-10 text-white" />
              </div>
            </div>
            Achievement Unlocked!
          </DialogTitle>
        </DialogHeader>
        
        <div className="text-center">
          <h3 className="text-2xl font-bold text-neutral-900 dark:text-white">
            {achievement.title}
          </h3>
          <p className="mt-2 text-neutral-600 dark:text-neutral-400">
            {achievement.description}
          </p>
          <div className="mt-4">
            <span className="text-3xl font-bold text-primary-600">
              +{achievement.xpEarned} XP
            </span>
          </div>
        </div>

        <div className="mt-6 space-y-2">
          <Button className="w-full" variant="outline" onClick={shareOnTwitter}>
            <Twitter className="mr-2 h-4 w-4" />
            Share on Twitter
          </Button>
          <Button className="w-full" variant="outline" onClick={shareOnLinkedIn}>
            <Linkedin className="mr-2 h-4 w-4" />
            Share on LinkedIn
          </Button>
          <Button className="w-full" variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Download Certificate
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
```

---

## 7. Static Data Models

```typescript
// data/challenges.ts
export interface Challenge {
  id: string
  slug: string
  title: string
  description: string
  difficulty: 'easy' | 'medium' | 'hard'
  category: string
  pattern: string
  acceptanceRate: number
  attempts: number
  completed: boolean
  testCases: TestCase[]
  starterCode: Record<string, string>
  solution: Record<string, string>
  hints: string[]
  timeComplexity: string
  spaceComplexity: string
}

export const challenges: Challenge[] = [
  {
    id: '1',
    slug: 'two-sum',
    title: 'Two Sum',
    description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
    difficulty: 'easy',
    category: 'arrays',
    pattern: 'Hash Table',
    acceptanceRate: 89,
    attempts: 12450,
    completed: true,
    testCases: [
      {
        id: '1',
        input: { nums: [2, 7, 11, 15], target: 9 },
        expected: [0, 1],
        description: 'Basic case'
      },
      {
        id: '2',
        input: { nums: [3, 2, 4], target: 6 },
        expected: [1, 2],
        description: 'Target in middle'
      }
    ],
    starterCode: {
      javascript: `function twoSum(nums, target) {\n  // Write your code here\n}`,
      python: `def two_sum(nums, target):\n    # Write your code here\n    pass`,
      typescript: `function twoSum(nums: number[], target: number): number[] {\n  // Write your code here\n}`
    },
    solution: {
      javascript: `function twoSum(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const complement = target - nums[i];\n    if (map.has(complement)) {\n      return [map.get(complement), i];\n    }\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
    },
    hints: [
      'Think about using a hash table to store numbers you\'ve seen',
      'For each number, check if its complement (target - number) exists in your hash table',
      'The optimal solution has O(n) time complexity and O(n) space complexity'
    ],
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)'
  },
  // More challenges...
]

// data/patterns.ts
export const dsaPatterns = [
  {
    id: 'two-pointers',
    name: 'Two Pointers',
    description: 'Use two pointers to traverse arrays or linked lists from different positions',
    challenges: 12,
    completed: 8,
    icon: 'ArrowLeftRight',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 'sliding-window',
    name: 'Sliding Window',
    description: 'Maintain a window that slides through the array',
    challenges: 10,
    completed: 5,
    icon: 'Square',
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 'fast-slow-pointers',
    name: 'Fast & Slow Pointers',
    description: 'Two pointers moving at different speeds for cycle detection',
    challenges: 8,
    completed: 3,
    icon: 'Rabbit',
    color: 'from-green-500 to-emerald-500'
  },
  {
    id: 'merge-intervals',
    name: 'Merge Intervals',
    description: 'Merge overlapping intervals or find gaps',
    challenges: 6,
    completed: 2,
    icon: 'Combine',
    color: 'from-yellow-500 to-orange-500'
  },
  {
    id: 'cyclic-sort',
    name: 'Cyclic Sort',
    description: 'Sort arrays where numbers are in a given range',
    challenges: 5,
    completed: 1,
    icon: 'RotateCw',
    color: 'from-red-500 to-rose-500'
  },
  {
    id: 'binary-search',
    name: 'Binary Search',
    description: 'Efficiently search sorted arrays with logarithmic time',
    challenges: 15,
    completed: 10,
    icon: 'Search',
    color: 'from-indigo-500 to-blue-500'
  },
  // ... more patterns
]

// data/pricing.ts
export const pricingPlans = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    interval: 'forever',
    description: 'Perfect for getting started',
    features: [
      '30% of all challenges',
      'Basic hints (3 per day)',
      'Community support',
      'Algorithm visualizations',
      'Basic progress tracking',
      'Mobile responsive'
    ],
    cta: 'Get Started',
    popular: false
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 12,
    interval: 'month',
    description: 'For serious learners',
    features: [
      'All 300+ challenges',
      'Unlimited AI hints',
      'Priority support',
      'Advanced analytics',
      'Code history & comparison',
      'Downloadable solutions',
      'Certification downloads',
      'No ads'
    ],
    cta: 'Start Free Trial',
    popular: true
  },
  {
    id: 'team',
    name: 'Team',
    price: 99,
    interval: 'month',
    description: 'For teams of 5+',
    features: [
      'Everything in Pro',
      'Team dashboard',
      'Custom challenges',
      'Interview prep mode',
      'SSO integration',
      'Priority support',
      'Usage analytics',
      'Bulk licenses'
    ],
    cta: 'Contact Sales',
    popular: false
  }
]

// data/testimonials.ts
export const testimonials = [
  {
    id: '1',
    name: 'Sarah Chen',
    role: 'Software Engineer @ Google',
    avatar: '/avatars/sarah.jpg',
    content: 'Skill-Arena helped me crack my FAANG interview. The visualization feature made complex algorithms finally click for me.',
    rating: 5
  },
  {
    id: '2',
    name: 'Michael Rodriguez',
    role: 'CS Student @ MIT',
    avatar: '/avatars/michael.jpg',
    content: 'The pattern-based approach is genius. Instead of memorizing 300 problems, I mastered 12 patterns that cover everything.',
    rating: 5
  },
  // More testimonials...
]
```

---

## 8. Animation & Interaction Patterns

### Scroll Animations

```typescript
// components/animations/fade-in.tsx
'use client'

import React from 'react'
import { motion, useInView } from 'framer-motion'

interface FadeInProps {
  children: React.ReactNode
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right'
}

export function FadeIn({ children, delay = 0, direction = 'up' }: FadeInProps) {
  const ref = React.useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const directions = {
    up: { y: 40 },
    down: { y: -40 },
    left: { x: 40 },
    right: { x: -40 },
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, ...directions[direction] }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
    >
      {children}
    </motion.div>
  )
}
```

### Code Editor Syntax Highlighting

```typescript
// styles/code-themes.css
.cm-editor {
  height: 100%;
  font-family: 'JetBrains Mono', monospace;
  font-size: 14px;
  line-height: 1.6;
}

.cm-scroller {
  overflow: auto;
}

.cm-content {
  padding: 16px;
}

.cm-line {
  padding: 0 4px;
}

/* Syntax highlighting tokens */
.cm-keyword { color: #569cd6; }
.cm-variable { color: #9cdcfe; }
.cm-string { color: #ce9178; }
.cm-comment { color: #6a9955; font-style: italic; }
.cm-number { color: #b5cea8; }
.cm-function { color: #dcdcaa; }
.cm-operator { color: #d4d4d4; }
.cm-bracket { color: #ffd700; }

/* Selection */
.cm-selectionBackground {
  background-color: #264f78 !important;
}

/* Active line */
.cm-activeLine {
  background-color: #2a2a2a;
}

/* Line numbers */
.cm-gutters {
  background-color: #1e1e1e;
  border-right: 1px solid #333;
  color: #858585;
}

.cm-activeLineGutter {
  background-color: #2a2a2a;
}
```

---

## 9. SEO Implementation

### Metadata Configuration

```typescript
// app/layout.tsx
import type { Metadata } from 'next'

export const metadata: Metadata = {
  metadataBase: new URL('https://skill-arena.com'),
  title: {
    default: 'Skill-Arena | Master Coding Through Interactive Sandboxes',
    template: '%s | Skill-Arena'
  },
  description: 'Transform passive learning into active mastery through interactive coding challenges, real-time algorithm visualizations, and AI-powered hints. Free tier available.',
  keywords: [
    'coding challenges',
    'algorithm visualization',
    'DSA practice',
    'interactive learning',
    'programming practice',
    'FAANG interview prep',
    'LeetCode alternative'
  ],
  authors: [{ name: 'Skill-Arena' }],
  creator: 'Skill-Arena',
  publisher: 'Skill-Arena',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'Skill-Arena | Master Coding Through Interactive Sandboxes',
    description: 'Transform passive learning into active mastery',
    url: 'https://skill-arena.com',
    siteName: 'Skill-Arena',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Skill-Arena Preview',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Skill-Arena',
    description: 'Master coding through interactive sandboxes',
    creator: '@skillarena',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}
```

### Structured Data

```typescript
// lib/structured-data.ts
export function generateChallengeSchema(challenge: Challenge) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: challenge.title,
    description: challenge.description,
    learningResourceType: 'Coding Challenge',
    educationalLevel: challenge.difficulty,
    interactivityType: 'active',
    about: {
      '@type': 'Thing',
      name: challenge.pattern,
    },
    typicalAgeRange: '18-',
  }
}

export function generateCourseSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: 'Data Structures & Algorithms Mastery',
    description: 'Master DSA through interactive coding challenges',
    provider: {
      '@type': 'Organization',
      name: 'Skill-Arena',
      sameAs: 'https://skill-arena.com',
    },
    educationalLevel: 'Intermediate',
    coursePrerequisites: 'Basic programming knowledge',
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'online',
      courseWorkload: 'PT40H',
    },
  }
}
```

---

## 10. Performance Optimization

### Next.js Configuration

```javascript
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  
  images: {
    domains: ['avatars.githubusercontent.com', 'lh3.googleusercontent.com'],
    formats: ['image/avif', 'image/webp'],
  },
  
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ['lucide-react', '@radix-ui/react-*'],
  },
  
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  
  async headers() {
    return [
      {
        source: '/:all*(svg|jpg|png|webp|avif)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig
```

### Font Optimization

```typescript
// app/layout.tsx
import { Inter, JetBrains_Mono } from 'next/font/google'
import localFont from 'next/font/local'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

const calSans = localFont({
  src: './fonts/CalSans-SemiBold.woff2',
  variable: '--font-cal-sans',
  display: 'swap',
})
```

### Image Optimization

```typescript
// components/shared/optimized-image.tsx
import Image from 'next/image'

interface OptimizedImageProps {
  src: string
  alt: string
  width?: number
  height?: number
  priority?: boolean
  className?: string
}

export function OptimizedImage({ 
  src, 
  alt, 
  width, 
  height, 
  priority = false,
  className 
}: OptimizedImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      className={className}
      placeholder="blur"
      blurDataURL="data:image/svg+xml;base64,..."
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
    />
  )
}
```

---

## 11. Accessibility Guidelines

### ARIA Labels & Landmarks

```typescript
// Example accessible navigation
<nav aria-label="Main navigation">
  <ul role="list">
    <li><a href="/practice" aria-current="page">Practice</a></li>
    <li><a href="/learn">Learn</a></li>
  </ul>
</nav>

// Example accessible modal
<Dialog 
  role="dialog"
  aria-labelledby="dialog-title"
  aria-describedby="dialog-description"
>
  <DialogTitle id="dialog-title">Achievement Unlocked!</DialogTitle>
  <DialogDescription id="dialog-description">
    You've completed the Two Pointers pattern
  </DialogDescription>
</Dialog>
```

### Keyboard Navigation

```typescript
// lib/hooks/use-keyboard-shortcuts.ts
import { useEffect } from 'react'

export function useKeyboardShortcuts(handlers: Record<string, () => void>) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      // Cmd/Ctrl + Enter to run code
      if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
        event.preventDefault()
        handlers.runCode?.()
      }
      
      // Cmd/Ctrl + S to submit
      if ((event.metaKey || event.ctrlKey) && event.key === 's') {
        event.preventDefault()
        handlers.submit?.()
      }
      
      // Escape to close modals
      if (event.key === 'Escape') {
        handlers.close?.()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [handlers])
}
```

---

## 12. Build & Deployment

### Environment Variables

```bash
# .env.local
NEXT_PUBLIC_APP_URL=https://skill-arena.com
NEXT_PUBLIC_API_URL=https://api.skill-arena.com

# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_pk
STRIPE_SECRET_KEY=your_stripe_sk
STRIPE_WEBHOOK_SECRET=your_webhook_secret

# Analytics
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=skill-arena.com

# Feature Flags
NEXT_PUBLIC_ENABLE_AI_HINTS=true
NEXT_PUBLIC_ENABLE_VISUALIZATIONS=true
```

### Build Script

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "type-check": "tsc --noEmit",
    "format": "prettier --write \"**/*.{ts,tsx,js,jsx,json,css,md}\"",
    "analyze": "ANALYZE=true next build"
  }
}
```

### Deployment Checklist

- [ ] All environment variables configured
- [ ] Lighthouse score > 90 on all pages
- [ ] TypeScript type errors resolved
- [ ] ESLint warnings addressed
- [ ] Core Web Vitals optimized (LCP < 2.5s, FID < 100ms, CLS < 0.1)
- [ ] Meta tags and OG images generated
- [ ] Sitemap.xml generated and submitted
- [ ] Robots.txt configured
- [ ] Error tracking (Sentry) configured
- [ ] Analytics (Plausible/GA4) configured
- [ ] CDN caching configured
- [ ] HTTPS enforced
- [ ] Security headers configured

---

## Summary

This front-end implementation guide provides:

1. **Complete Technology Stack** - Next.js 15, TypeScript, Tailwind CSS, shadcn/ui
2. **Comprehensive Component Library** - 50+ reusable UI components
3. **All Major Pages** - Homepage, Practice, Challenges, Dashboard, Profile, Settings
4. **Complete User Flows** - Onboarding, Challenge solving, Achievement sharing
5. **Static Data Models** - Challenges, patterns, pricing, testimonials
6. **Animation Patterns** - Scroll animations, micro-interactions, transitions
7. **SEO Implementation** - Metadata, structured data, sitemap generation
8. **Performance Optimizations** - Image optimization, code splitting, caching
9. **Accessibility Standards** - WCAG 2.1 AA compliance, keyboard navigation
10. **Deployment Strategy** - Environment config, build scripts, checklist

The architecture is production-ready, follows best practices, and provides an excellent developer experience with TypeScript, modern React patterns, and a scalable component system.

**Estimated Development Time with AI Assistance:** 6-8 weeks for MVP
**Estimated Bundle Size:** < 200KB initial load (gzipped)
**Target Performance:** Lighthouse score 90+ across all metrics
