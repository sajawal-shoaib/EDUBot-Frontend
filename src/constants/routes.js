/**
 * Central route path constants — import these instead of hardcoding
 * strings, so route changes only need to happen in one place.
 */
export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",

  DASHBOARD: "/dashboard",
  CHAT: "/chat",
  NOTES: "/notes",
  QUIZ: "/quiz",
  FLASHCARDS: "/flashcards",
  STUDY_PLANNER: "/study-planner",
  PROFILE: "/profile",
  SETTINGS: "/settings",
};

/** Routes that require an authenticated user (used by DashboardLayout guards). */
export const PROTECTED_ROUTES = [
  ROUTES.DASHBOARD,
  ROUTES.CHAT,
  ROUTES.NOTES,
  ROUTES.QUIZ,
  ROUTES.FLASHCARDS,
  ROUTES.STUDY_PLANNER,
  ROUTES.PROFILE,
  ROUTES.SETTINGS,
];

/** Routes only accessible when logged out (used by AuthLayout redirects). */
export const PUBLIC_ONLY_ROUTES = [ROUTES.LOGIN, ROUTES.REGISTER];
