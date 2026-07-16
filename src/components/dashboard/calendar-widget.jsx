import { Link } from "react-router-dom";
import { CalendarDays } from "lucide-react";

import { Card } from "../../ui/card";
import { ROUTES } from "../../constants/routes";
import { formatDate } from "../../utils/helpers";

const FALLBACK_EVENTS = [
  { id: 1, title: "React Quiz", date: new Date(Date.now() + 86400000) },
  { id: 2, title: "Algorithms Assignment", date: new Date(Date.now() + 86400000 * 3) },
  { id: 3, title: "Database Midterm", date: new Date(Date.now() + 86400000 * 6) },
];

/**
 * <CalendarWidget events={[{ id, title, date }]} />
 * Shows the next few upcoming study-planner items, not a full calendar grid —
 * keeps the dashboard focused on "what's next" rather than duplicating
 * the full planner page.
 */
function CalendarWidget({ events }) {
  const items = events?.length ? events : FALLBACK_EVENTS;

  return (
    <Card>
      <div className="mb-5 flex items-center justify-between">
        <h4 className="text-lg font-semibold text-slate-900 dark:text-white">Upcoming</h4>
        <Link
          to={ROUTES.STUDY_PLANNER}
          className="text-sm font-medium text-indigo-600 hover:underline"
        >
          View planner
        </Link>
      </div>

      <div className="space-y-4">
        {items.map((event) => (
          <div key={event.id} className="flex items-center gap-3">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-pink-100 text-pink-600">
              <CalendarDays size={18} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-slate-800 dark:text-slate-100">
                {event.title}
              </p>
              <p className="text-xs text-slate-400 dark:text-slate-500">{formatDate(event.date)}</p>
            </div>
          </div>
        ))}

        {items.length === 0 && (
          <p className="text-sm text-slate-400 dark:text-slate-500">Nothing scheduled yet.</p>
        )}
      </div>
    </Card>
  );
}

export default CalendarWidget;
