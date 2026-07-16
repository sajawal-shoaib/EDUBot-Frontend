import { NavLink } from "react-router-dom";
import { Sparkles, LogOut } from "lucide-react";

import { DASHBOARD_NAV, ACCOUNT_NAV } from "../../constants/navigation";
import { useAuth } from "../../hooks/use-auth";
import { getInitials } from "../../utils/helpers";
import { cn } from "../../utils/cn";

function NavItem({ item }) {
  const Icon = item.icon;

  return (
    <NavLink
      to={item.path}
      className={({ isActive }) =>
        cn(
          "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition",
          isActive
            ? "bg-indigo-600 text-white shadow-sm"
            : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
        )
      }
    >
      <Icon size={20} />
      {item.label}
    </NavLink>
  );
}

/**
 * Fixed-width dashboard sidebar. Rendered by dashboard-layout.jsx.
 * On mobile, wrap this in a slide-over drawer (see dashboard-layout.jsx).
 */
function Sidebar() {
  const { user, logout } = useAuth();

  return (
    <aside className="flex h-full w-64 flex-col border-r border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800">

      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
          <Sparkles size={20} />
        </div>
        <span className="text-xl font-bold text-slate-900 dark:text-white">EDUBot</span>
      </div>

      {/* Main nav */}
      <nav className="flex-1 space-y-1 px-4">
        {DASHBOARD_NAV.map((item) => (
          <NavItem key={item.path} item={item} />
        ))}
      </nav>

      {/* Account nav */}
      <div className="space-y-1 border-t border-slate-200 dark:border-slate-700 px-4 py-4">
        {ACCOUNT_NAV.map((item) => (
          <NavItem key={item.path} item={item} />
        ))}
      </div>

      {/* User footer */}
      <div className="flex items-center gap-3 border-t border-slate-200 dark:border-slate-700 px-6 py-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
          {getInitials(user?.name) || "U"}
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
            {user?.name || "Guest"}
          </p>
          <p className="truncate text-xs text-slate-500 dark:text-slate-400">
            {user?.email || ""}
          </p>
        </div>

        <button
          onClick={logout}
          className="text-slate-400 dark:text-slate-500 transition hover:text-red-500"
          aria-label="Log out"
        >
          <LogOut size={18} />
        </button>
      </div>

    </aside>
  );
}

export default Sidebar;
