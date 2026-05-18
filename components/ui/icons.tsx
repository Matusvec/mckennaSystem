/**
 * @file components/ui/icons.tsx
 *
 * Centralised re-export of Lucide React icons used across the UPBI Ignite app.
 * Importing from here (instead of directly from lucide-react) ensures every
 * surface uses the same icon set and makes future icon swaps a single-file change.
 *
 * @example
 * ```tsx
 * import { Home, Bell, ChevronRight } from '@/components/ui/icons'
 * ```
 */

export {
  Home,
  LayoutGrid,
  ListChecks,
  TrendingUp,
  MessageCircle,
  Users,
  Bell,
  Menu,
  X,
  LogOut,
  ChevronRight,
  ChevronDown,
  ArrowRight,
  Sparkles,
  Award,
  BookOpen,
  Globe,
  Mail,
} from 'lucide-react'
