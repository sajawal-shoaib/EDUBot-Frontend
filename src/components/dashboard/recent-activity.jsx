import { MessageSquare, Layers3, CalendarDays, FileText, Brain } from "lucide-react";

import { Card } from "../../ui/card";
import { formatRelativeTime } from "../../utils/helpers";

const ICONS = {
  chat: { icon: MessageSquare, color: "text-indigo-600" },
  flashcards: { icon: Layers3, color: "text-cyan-600" },
  planner: { icon: CalendarDays, color: "text-emerald-600" },
  note: { icon: FileText, color: "text-pink-600" },
  quiz: { icon: Brain, color: "text-orange-600" },
};

const FALLBACK_ACTIVITY = [
  { id: 1, type: "chat", text: "Asked AI about React Hooks", timestamp: Date.now() - 1000 * 60 * 40 },
  { id: 2, type: "flashcards", text: "Generated Flashcards", timestamp: Date.now() - 1000 * 60 * 60 * 5 },
  { id: 3, type: "planner", text: "Planned tomorrow's study session", timestamp: Date.now() - 1000 * 60 * 60 * 20 },
];

/**
 * <RecentActivity items={[{ id, type, text, timestamp }]} />
 * Falls back to sample data if no items are passed yet.
 */
function RecentActivity({ items }) {
  const activity = items?.length ? items : FALLBACK_ACTIVITY;

  return (
    <Card>
      <h4 className="text-lg font-semibold text-slate-900 dark:text-white">Recent Activity</h4>

      <div className="mt-6 space-y-4">
        {activity.map((item) => {
          const config = ICONS[item.type] || ICONS.note;
          const Icon = config.icon;

          return (
            <div key={item.id} className="flex items-center gap-3">
              <Icon className={config.color} size={18} />
              <span className="flex-1 text-sm text-slate-700 dark:text-slate-200">{item.text}</span>
              <span className="text-xs text-slate-400 dark:text-slate-500">
                {formatRelativeTime(item.timestamp)}
              </span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

export default RecentActivity;
