import { useLocation } from "react-router-dom";
import { Menu, Search, Bell, Moon, Sun } from "lucide-react";

import { DASHBOARD_NAV, ACCOUNT_NAV } from "../../constants/navigation";
import { useTheme } from "../../hooks/use-theme";
import { useAuth } from "../../hooks/use-auth";
import { getInitials } from "../../utils/helpers";

function getPageTitle(pathname) {
  const match = [...DASHBOARD_NAV, ...ACCOUNT_NAV].find(
    (item) => item.path === pathname
  );
  return match?.label || "Dashboard";
}

/**
 * Top bar shown above every dashboard page. onMenuClick opens the
 * mobile sidebar drawer (wired up in dashboard-layout.jsx).
 */
function Topbar({ onMenuClick }) {
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();
  const { user } = useAuth();

  return (
    <header className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-6 py-4 lg:px-8">

      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="text-slate-500 dark:text-slate-400 lg:hidden"
          aria-label="Open menu"
        >
          <Menu size={22} />
        </button>

        <h1 className="text-xl font-bold text-slate-900 dark:text-white">
          {getPageTitle(location.pathname)}
        </h1>
      </div>

      <div className="flex items-center gap-4">

        <div className="hidden items-center rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2 md:flex">
          <Search className="text-slate-400 dark:text-slate-500" size={18} />
          <input
            type="text"
            placeholder="Search..."
            className="ml-2 w-48 bg-transparent text-sm outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500"
          />
        </div>

        <button
          onClick={toggleTheme}
          className="rounded-xl p-2 text-slate-500 dark:text-slate-400 transition hover:bg-slate-100 dark:hover:bg-slate-700"
          aria-label="Toggle theme"
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <button
          className="relative rounded-xl p-2 text-slate-500 dark:text-slate-400 transition hover:bg-slate-100 dark:hover:bg-slate-700"
          aria-label="Notifications"
        >
          <Bell size={20} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-indigo-600" />
        </button>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
          {getInitials(user?.name) || "U"}
        </div>

      </div>

    </header>
  );
}

export default Topbar;
