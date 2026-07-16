import { useEffect, useState } from "react";

import WelcomeBanner from "../components/dashboard/welcome-banner";
import OverviewCards from "../components/dashboard/overview-cards";
import QuickActions from "../components/dashboard/quick-actions";
import RecentActivity from "../components/dashboard/recent-activity";
import LearningProgress from "../components/dashboard/learning-progress";
import CalendarWidget from "../components/dashboard/calendar-widget";
import StudyChart from "../components/dashboard/study-chart";
import AiRecommendation from "../components/dashboard/ai-recommendation";
import DoorReveal from "../components/door-reveal";
import { useAuth } from "../hooks/use-auth";
import api from "../lib/axios";

function Dashboard() {
  const { user } = useAuth();
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    let isMounted = true;

    // Backend isn't wired up yet — widgets fall back to sample data
    // on their own if summary stays null, so this fails silently.
    api
      .get("/dashboard/summary")
      .then(({ data }) => {
        if (isMounted) setSummary(data);
      })
      .catch(() => {
        // Expected until /dashboard/summary exists on the backend.
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <DoorReveal storageKey="edubot_door_dashboard">
      <div className="space-y-6">

        <WelcomeBanner
          name={user?.name}
          studiedHours={summary?.studiedHours}
          goalHours={summary?.goalHours ?? 5}
        />

        <OverviewCards stats={summary?.stats} />

        <QuickActions />

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <StudyChart data={summary?.weeklyHours} />
            <RecentActivity items={summary?.activity} />
          </div>

          <div className="space-y-6">
            <LearningProgress subjects={summary?.subjects} />
            <CalendarWidget events={summary?.upcoming} />
            <AiRecommendation text={summary?.recommendation} />
          </div>
        </div>

      </div>
    </DoorReveal>
  );
}

export default Dashboard;
