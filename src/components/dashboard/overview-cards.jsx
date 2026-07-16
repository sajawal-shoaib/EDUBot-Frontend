import { FileText, Brain, Flame, TrendingUp } from "lucide-react";

import { Card } from "../../ui/card";
import { FEATURE_COLORS } from "../../constants/colors";

const DEFAULT_ICONS = [
  { key: "notes", label: "Notes Created", icon: FileText, color: "indigo" },
  { key: "quizzes", label: "AI Quizzes", icon: Brain, color: "cyan" },
  { key: "streak", label: "Study Streak", icon: Flame, color: "orange" },
  { key: "progress", label: "Weekly Progress", icon: TrendingUp, color: "emerald" },
];

/**
 * <OverviewCards stats={{ notes: 128, quizzes: 46, streak: "12 Days", progress: "82%" }} />
 */
function OverviewCards({ stats = {} }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {DEFAULT_ICONS.map(({ key, label, icon: Icon, color }) => {
        const palette = FEATURE_COLORS[color];

        return (
          <Card key={key}>
            <div className="flex items-center gap-3">
              <div className={`rounded-xl p-3 ${palette.bg}`}>
                <Icon className={palette.text} size={22} />
              </div>

              <div>
                <h4 className="font-semibold text-slate-900 dark:text-white">{label}</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {stats[key] ?? "—"}
                </p>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}

export default OverviewCards;
