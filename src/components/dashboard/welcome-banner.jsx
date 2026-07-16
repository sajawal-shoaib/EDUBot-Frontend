import { Link } from "react-router-dom";

import Button from "../../ui/button";
import { ROUTES } from "../../constants/routes";
import { calculatePercentage } from "../../utils/helpers";

/**
 * <WelcomeBanner name="Ali" studiedHours={3} goalHours={5} />
 */
function WelcomeBanner({ name, studiedHours = 0, goalHours = 5 }) {
  const percent = calculatePercentage(studiedHours, goalHours);

  return (
    <div className="flex flex-col gap-6 rounded-2xl bg-white dark:bg-slate-800 p-6 shadow-sm md:flex-row md:items-center md:justify-between">

      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          Welcome back{name ? `, ${name}` : ""} 👋
        </h2>
        <p className="mt-1 text-slate-500 dark:text-slate-400">Let's continue learning today.</p>
      </div>

      <div className="flex items-center gap-6">

        <div className="w-40">
          <div className="flex items-baseline justify-between text-sm">
            <span className="font-semibold text-slate-900 dark:text-white">
              {studiedHours} / {goalHours} hrs
            </span>
            <span className="text-slate-400 dark:text-slate-500">{percent}%</span>
          </div>
          <div className="mt-2 h-2.5 rounded-full bg-slate-100 dark:bg-slate-700">
            <div
              className="h-full rounded-full bg-indigo-600 transition-all"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        <Link to={ROUTES.CHAT}>
          <Button>New Chat</Button>
        </Link>

      </div>

    </div>
  );
}

export default WelcomeBanner;
