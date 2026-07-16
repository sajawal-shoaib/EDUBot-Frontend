import { Routes, Route, Navigate } from "react-router-dom";

import AuthLayout from "../layouts/auth-layout";
import DashboardLayout from "../layouts/dashboard-layout";

import Landing from "../pages/landing";
import Login from "../pages/login";
import Register from "../pages/register";
import Dashboard from "../pages/dashboard";
import Chat from "../pages/chat";
import Notes from "../pages/notes";
import Quiz from "../pages/quiz";
import Flashcards from "../pages/flashcards";
import StudyPlanner from "../pages/studyplanner";
import Profile from "../pages/profile";
import Settings from "../pages/settings";

import { ROUTES } from "../constants/routes";

/**
 * Central route tree.
 *
 * - ROUTES.HOME is public and standalone (no shared layout).
 * - AuthLayout wraps /login and /register.
 * - DashboardLayout wraps every authenticated app route and redirects
 *   to /login on its own if there's no session (see layouts/dashboard-layout.jsx).
 */
function AppRoutes() {
  return (
    <Routes>
      <Route path={ROUTES.HOME} element={<Landing />} />

      <Route element={<AuthLayout />}>
        <Route path={ROUTES.LOGIN} element={<Login />} />
        <Route path={ROUTES.REGISTER} element={<Register />} />
      </Route>

      <Route element={<DashboardLayout />}>
        <Route path={ROUTES.DASHBOARD} element={<Dashboard />} />
        <Route path={ROUTES.CHAT} element={<Chat />} />
        <Route path={ROUTES.NOTES} element={<Notes />} />
        <Route path={ROUTES.QUIZ} element={<Quiz />} />
        <Route path={ROUTES.FLASHCARDS} element={<Flashcards />} />
        <Route path={ROUTES.STUDY_PLANNER} element={<StudyPlanner />} />
        <Route path={ROUTES.PROFILE} element={<Profile />} />
        <Route path={ROUTES.SETTINGS} element={<Settings />} />
      </Route>

      <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
    </Routes>
  );
}

export default AppRoutes;
