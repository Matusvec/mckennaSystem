'use client'

/**
 * @file components/layout/app-shell.tsx
 *
 * Authenticated application shell — used by app/(authenticated)/layout.tsx.
 *
 * Layout:
 *   Left rail (sidebar) — collapsed icons on mobile (Sheet), expanded labels on desktop.
 *   Top bar           — step pill, notification bell, user avatar dropdown.
 *
 * The sidebar nav items each use `usePathname()` to determine active state.
 * Active items get an amber left-edge accent bar.
 *
 * Accessibility:
 *   - nav landmark with aria-label="App navigation"
 *   - Icon-only buttons (mobile collapse) have aria-label
 *   - Avatar dropdown button has aria-label
 *   - Skip link in root layout targets #main-content inside this shell
 *
 * @example
 * ```tsx
 * // app/(authenticated)/layout.tsx
 * import { AppShell } from '@/components/layout/app-shell'
 *
 * export default async function AuthLayout({ children }) {
 *   const user = await requireUser()
 *   return <AppShell user={user} currentStep={28}>{children}</AppShell>
 * }
 * ```
 */

import * as React from 'react'
import Link from 'next/link'
import type { Route } from 'next'
import { usePathname } from 'next/navigation'
import type { User } from '@supabase/supabase-js'
import { BrandMark } from './brand-mark'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Home,
  ListChecks,
  TrendingUp,
  MessageCircle,
  Users,
  Bell,
  Menu,
  LogOut,
  BookOpen,
} from '@/components/ui/icons'
import { cn } from '@/lib/utils'

// ---------------------------------------------------------------------------
// Nav item definitions
// ---------------------------------------------------------------------------

interface NavItem {
  label: string
  href: string
  icon: React.ElementType
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Today', href: '/dashboard', icon: Home },
  { label: 'Steps', href: '/steps', icon: ListChecks },
  { label: 'Progress', href: '/progress', icon: TrendingUp },
  { label: 'Guide', href: '/guide', icon: MessageCircle },
  { label: 'Cohort', href: '/cohort', icon: Users },
  { label: 'Curriculum', href: '/curriculum', icon: BookOpen },
]

// ---------------------------------------------------------------------------
// Sidebar nav link
// ---------------------------------------------------------------------------

interface NavLinkProps {
  item: NavItem
  expanded: boolean
  onNavigate?: () => void
}

function NavLink({ item, expanded, onNavigate }: NavLinkProps) {
  const pathname = usePathname()
  const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
  const Icon = item.icon

  return (
    <Link
      href={item.href as Route}
      onClick={onNavigate}
      aria-current={isActive ? 'page' : undefined}
      className={cn(
        'relative flex items-center gap-3 rounded px-3 py-2.5',
        'text-sm font-semibold font-sans leading-ui',
        'transition-colors duration-150',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500',
        isActive
          ? 'text-ink bg-amber-100'
          : 'text-ink-secondary hover:text-ink hover:bg-cream-200',
      )}
    >
      {/* Amber left-edge accent on active items */}
      {isActive && (
        <span
          aria-hidden="true"
          className="absolute left-0 inset-y-1 w-0.5 rounded-full bg-amber-500"
        />
      )}
      <Icon
        className="size-4 shrink-0"
        aria-hidden="true"
      />
      {expanded && <span>{item.label}</span>}
      {!expanded && (
        <span className="sr-only">{item.label}</span>
      )}
    </Link>
  )
}

// ---------------------------------------------------------------------------
// User initials avatar (no image yet — placeholder)
// ---------------------------------------------------------------------------

function UserAvatar({ email }: { email: string | undefined }) {
  const initial = email ? email[0].toUpperCase() : '?'
  return (
    <span
      className={cn(
        'inline-flex items-center justify-center',
        'size-8 rounded-full bg-navy-100 text-navy-900',
        'text-sm font-bold font-sans leading-none',
        'shrink-0',
      )}
      aria-hidden="true"
    >
      {initial}
    </span>
  )
}

// ---------------------------------------------------------------------------
// Desktop sidebar
// ---------------------------------------------------------------------------

interface SidebarProps {
  user: User
  currentStep: number
}

function Sidebar({ user }: SidebarProps) {
  return (
    <aside
      className="hidden lg:flex flex-col w-56 shrink-0 border-r border-border-subtle bg-surface min-h-dvh"
      aria-label="App navigation"
    >
      {/* Brand in sidebar */}
      <div className="px-4 py-5">
        <BrandMark />
      </div>

      <Separator />

      {/* Nav items */}
      <nav className="flex-1 px-2 py-4 flex flex-col gap-0.5">
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.href} item={item} expanded />
        ))}
      </nav>

      {/* User info at bottom */}
      <Separator />
      <div className="px-3 py-3">
        <p className="text-xs text-muted-foreground truncate">{user.email}</p>
      </div>
    </aside>
  )
}

// ---------------------------------------------------------------------------
// Top bar
// ---------------------------------------------------------------------------

interface TopBarProps {
  user: User
  currentStep: number
  onMobileMenuOpen: () => void
}

function TopBar({ user, currentStep, onMobileMenuOpen }: TopBarProps) {
  return (
    <header className="h-14 flex items-center justify-between px-4 border-b border-border-subtle bg-surface shrink-0">
      {/* Left: mobile hamburger + brand */}
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={onMobileMenuOpen}
          aria-label="Open navigation menu"
        >
          <Menu className="size-5" />
        </Button>
        {/* Brand visible on mobile when sidebar is hidden */}
        <div className="lg:hidden">
          <BrandMark />
        </div>
      </div>

      {/* Center: current step indicator (placeholder) */}
      <div className="hidden sm:flex items-center gap-2">
        <span className="text-xs text-muted-foreground font-sans font-medium">Currently on</span>
        <Badge variant="amber">Step {currentStep}</Badge>
      </div>

      {/* Right: bell + user avatar dropdown */}
      <div className="flex items-center gap-2">
        {/* Notification bell — placeholder */}
        <Button
          variant="ghost"
          size="icon"
          aria-label="Notifications (coming soon)"
          disabled
        >
          <Bell className="size-4" />
        </Button>

        {/* User dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              className={cn(
                'rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500',
              )}
              aria-label="User menu"
            >
              <UserAvatar email={user.email} />
            </button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel className="normal-case text-sm font-normal">
              {user.email}
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <form method="post" action="/logout" className="w-full">
                <button
                  type="submit"
                  className="flex w-full items-center gap-2 text-sm text-ink"
                >
                  <LogOut className="size-4 text-muted-foreground" />
                  Sign out
                </button>
              </form>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}

// ---------------------------------------------------------------------------
// Mobile nav Sheet
// ---------------------------------------------------------------------------

interface MobileNavProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  user: User
}

function MobileNav({ open, onOpenChange, user }: MobileNavProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>
            <BrandMark asLink={false} />
          </SheetTitle>
        </SheetHeader>

        <Separator className="my-2" />

        <nav
          aria-label="Mobile app navigation"
          className="flex flex-col gap-0.5 mt-4"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.href}
              item={item}
              expanded
              onNavigate={() => onOpenChange(false)}
            />
          ))}
        </nav>

        <Separator className="mt-4 mb-3" />
        <p className="text-xs text-muted-foreground px-3 truncate">{user.email}</p>
      </SheetContent>
    </Sheet>
  )
}

// ---------------------------------------------------------------------------
// AppShell — the composed layout
// ---------------------------------------------------------------------------

interface AppShellProps {
  /** Authenticated Supabase user (from requireUser() in the layout). */
  user: User
  /** Current active step number (1–80). Shown as a pill in the top bar. */
  currentStep: number
  children: React.ReactNode
}

/**
 * Authenticated app shell — wraps all pages inside (authenticated)/.
 *
 * Renders a left sidebar (desktop) and a Sheet-based mobile nav.
 * Top bar shows the current step, notification bell, and user dropdown.
 */
function AppShell({ user, currentStep, children }: AppShellProps) {
  const [mobileNavOpen, setMobileNavOpen] = React.useState(false)

  return (
    <div className="flex min-h-dvh bg-background">
      {/* Desktop sidebar */}
      <Sidebar user={user} currentStep={currentStep} />

      {/* Mobile nav sheet */}
      <MobileNav
        open={mobileNavOpen}
        onOpenChange={setMobileNavOpen}
        user={user}
      />

      {/* Main content area */}
      <div className="flex flex-col flex-1 min-w-0">
        <TopBar
          user={user}
          currentStep={currentStep}
          onMobileMenuOpen={() => setMobileNavOpen(true)}
        />

        <main id="main-content" className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  )
}

export { AppShell }
