import { useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { X } from "lucide-react";

import Sidebar from "../components/dashboard/sidebar";
import Topbar from "../components/dashboard/topbar";
import Loader from "../ui/laoder";
import { useAuth } from "../hooks/use-auth";
import { ROUTES } from "../constants/routes";

/**
 * Wraps every /dashboard, /chat, /notes, etc. route. Redirects to
 * /login if there's no authenticated user once the auth check settles.
 */
function DashboardLayout() {
  const { isAuthenticated, isLoading } = useAuth();
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  if (isLoading) {
    return <Loader fullScreen size="lg" label="Loading your workspace..." />;
  }

  // ⚠️ TEMPORARY — preview mode: auth guard disabled so every dashboard
  // route can be viewed without logging in. Delete this comment and
  // uncomment the block below before shipping.
  //
  // if (!isAuthenticated) {
  //   return <Navigate to={ROUTES.LOGIN} replace />;
  // }

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-slate-900">

      {/* Desktop sidebar */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Mobile sidebar drawer */}
      {isMobileNavOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-slate-900/40"
            onClick={() => setIsMobileNavOpen(false)}
          />
          <div className="relative z-50 h-full">
            <div className="absolute right-4 top-4 z-10">
              <button
                onClick={() => setIsMobileNavOpen(false)}
                className="rounded-lg bg-white dark:bg-slate-800 p-2 shadow"
                aria-label="Close menu"
              >
                <X size={18} />
              </button>
            </div>
            <Sidebar />
          </div>
        </div>
      )}

      <div className="flex flex-1 flex-col overflow-hidden">
        <Topbar onMenuClick={() => setIsMobileNavOpen(true)} />

        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          <Outlet />
        </main>
      </div>

    </div>
  );
}

export default DashboardLayout;
