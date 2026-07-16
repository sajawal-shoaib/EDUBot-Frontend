import { Link } from "react-router-dom";
import { MessageSquare, FileText, Brain, Layers3 } from "lucide-react";

import { Card } from "../../ui/card";
import { FEATURE_COLORS } from "../../constants/colors";
import { ROUTES } from "../../constants/routes";

const ACTIONS = [
  { label: "Ask AI", path: ROUTES.CHAT, icon: MessageSquare, color: "indigo" },
  { label: "New Note", path: ROUTES.NOTES, icon: FileText, color: "cyan" },
  { label: "Take Quiz", path: ROUTES.QUIZ, icon: Brain, color: "orange" },
  { label: "Flashcards", path: ROUTES.FLASHCARDS, icon: Layers3, color: "emerald" },
];

/**
 * Row of shortcut tiles into the main study tools.
 */
function QuickActions() {
  return (
    <Card>
      <h4 className="mb-5 text-lg font-semibold text-slate-900 dark:text-white">Quick Actions</h4>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {ACTIONS.map(({ label, path, icon: Icon, color }) => {
          const palette = FEATURE_COLORS[color];

          return (
            <Link
              key={path}
              to={path}
              className="flex flex-col items-center gap-3 rounded-xl border border-slate-100 dark:border-slate-700 p-4 text-center transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className={`rounded-xl p-3 ${palette.bg}`}>
                <Icon className={palette.text} size={22} />
              </div>
              <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{label}</span>
            </Link>
          );
        })}
      </div>
    </Card>
  );
}

export default QuickActions;
