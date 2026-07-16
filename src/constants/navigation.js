import {
  LayoutDashboard,
  MessageSquare,
  FileText,
  Brain,
  Layers3,
  CalendarDays,
  User,
  Settings,
} from "lucide-react";

import { ROUTES } from "./routes";

/**
 * Dashboard sidebar navigation. Used by both components/dashboard/sidebar.jsx
 * and the mobile nav drawer, so the two never drift out of sync.
 */
export const DASHBOARD_NAV = [
  { label: "Dashboard", path: ROUTES.DASHBOARD, icon: LayoutDashboard },
  { label: "AI Chat", path: ROUTES.CHAT, icon: MessageSquare },
  { label: "Notes", path: ROUTES.NOTES, icon: FileText },
  { label: "Quiz", path: ROUTES.QUIZ, icon: Brain },
  { label: "Flashcards", path: ROUTES.FLASHCARDS, icon: Layers3 },
  { label: "Study Planner", path: ROUTES.STUDY_PLANNER, icon: CalendarDays },
];

/** Shown at the bottom of the sidebar, separated from the main nav. */
export const ACCOUNT_NAV = [
  { label: "Profile", path: ROUTES.PROFILE, icon: User },
  { label: "Settings", path: ROUTES.SETTINGS, icon: Settings },
];
