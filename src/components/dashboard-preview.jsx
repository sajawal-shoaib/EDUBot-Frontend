import { LayoutDashboard, MessageSquare, FileText, Brain, TrendingUp } from "lucide-react";

import { Container } from "../ui/container";
import { SectionTitle } from "../ui/section-title";
import { Card } from "../ui/card";

const NAV_ITEMS = [
  { label: "Dashboard", icon: LayoutDashboard, active: true },
  { label: "AI Chat", icon: MessageSquare },
  { label: "Notes", icon: FileText },
  { label: "Quiz", icon: Brain },
];

function DashboardPreview() {
  return (
    <section id="dashboard-preview" className="bg-slate-50 dark:bg-slate-900 py-24">
      <Container>
        <SectionTitle
          eyebrow="How It Works"
          title="One dashboard, everything in view"
          description="Your chats, notes, quizzes, and progress live together — so you always know exactly where to pick back up."
        />

        <Card className="mx-auto mt-16 max-w-5xl overflow-hidden p-0 shadow-2xl">
          <div className="flex">

            <div className="hidden w-48 flex-shrink-0 border-r border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-800 p-4 sm:block">
              <div className="space-y-1">
                {NAV_ITEMS.map((item) => (
                  <div
                    key={item.label}
                    className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium ${
                      item.active
                        ? "bg-indigo-600 text-white"
                        : "text-slate-500 dark:text-slate-400"
                    }`}
                  >
                    <item.icon size={14} />
                    {item.label}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex-1 bg-slate-50 dark:bg-slate-900 p-6">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                Welcome back, Sarah 👋
              </p>

              <div className="mt-4 grid grid-cols-3 gap-3">
                {[
                  { label: "Study Hours", value: "12.5h" },
                  { label: "Quizzes Taken", value: "24" },
                  { label: "Avg. Score", value: "88%" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl bg-white dark:bg-slate-800 p-3 shadow-sm"
                  >
                    <p className="text-lg font-bold text-slate-900 dark:text-white">
                      {stat.value}
                    </p>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-xl bg-white dark:bg-slate-800 p-4 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
                  <TrendingUp size={14} className="text-indigo-600" />
                  Weekly Progress
                </div>
                <div className="mt-3 flex h-16 items-end gap-2">
                  {[40, 65, 50, 80, 60, 90, 70].map((height, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t bg-indigo-200"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Card>
      </Container>
    </section>
  );
}

export default DashboardPreview;
