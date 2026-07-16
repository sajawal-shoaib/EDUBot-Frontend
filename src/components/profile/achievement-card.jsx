import { Award, Lock } from "lucide-react";

import { Card } from "../../ui/card";
import { cn } from "../../utils/cn";
import { formatDate } from "../../utils/helpers";

/**
 * <AchievementCard achievement={{ title, description, isUnlocked, unlockedAt }} />
 */
function AchievementCard({ achievement }) {
  return (
    <Card
      className={cn(
        "flex items-start gap-4",
        !achievement.isUnlocked && "opacity-50"
      )}
    >
      <div
        className={cn(
          "flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl",
          achievement.isUnlocked
            ? "bg-orange-100 text-orange-600"
            : "bg-slate-100 dark:bg-slate-700 text-slate-400 dark:text-slate-500"
        )}
      >
        {achievement.isUnlocked ? <Award size={20} /> : <Lock size={18} />}
      </div>

      <div>
        <p className="text-sm font-semibold text-slate-900 dark:text-white">
          {achievement.title}
        </p>
        <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
          {achievement.description}
        </p>
        {achievement.isUnlocked && achievement.unlockedAt && (
          <p className="mt-2 text-xs text-slate-400 dark:text-slate-500">
            Unlocked {formatDate(achievement.unlockedAt)}
          </p>
        )}
      </div>
    </Card>
  );
}

export default AchievementCard;
