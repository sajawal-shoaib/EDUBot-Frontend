import { Card } from "../../ui/card";
import { FEATURE_COLORS } from "../../constants/colors";

const FALLBACK_SUBJECTS = [
  { subject: "JavaScript", percent: 78, color: "indigo" },
  { subject: "Data Structures", percent: 62, color: "cyan" },
  { subject: "React", percent: 45, color: "orange" },
  { subject: "Databases", percent: 30, color: "emerald" },
];

/**
 * <LearningProgress subjects={[{ subject, percent, color }]} />
 */
function LearningProgress({ subjects }) {
  const data = subjects?.length ? subjects : FALLBACK_SUBJECTS;

  return (
    <Card>
      <h4 className="mb-6 text-lg font-semibold text-slate-900 dark:text-white">
        Learning Progress
      </h4>

      <div className="space-y-5">
        {data.map(({ subject, percent, color = "indigo" }) => {
          const palette = FEATURE_COLORS[color];

          return (
            <div key={subject}>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="font-medium text-slate-700 dark:text-slate-200">{subject}</span>
                <span className="text-slate-400 dark:text-slate-500">{percent}%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-700">
                <div
                  className={`h-full rounded-full ${palette.solid} transition-all`}
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

export default LearningProgress;
