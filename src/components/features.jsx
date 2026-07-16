import { MessageSquare, Target, Brain, FileText, Languages, Flame } from "lucide-react";

import { Container } from "../ui/container";
import { SectionTitle } from "../ui/section-title";
import { Card } from "../ui/card";
import { FEATURE_COLORS } from "../constants/colors";

const FEATURES = [
  {
    icon: MessageSquare,
    color: "indigo",
    title: "Instant AI Chat",
    description:
      "Ask anything — from calculus to Pakistan Studies — and get answers that actually explain.",
  },
  {
    icon: Target,
    color: "cyan",
    title: "Exam Predictor",
    description:
      "Feed in past papers; EDUBot flags the questions most likely to reappear this term.",
  },
  {
    icon: Brain,
    color: "orange",
    title: "Quiz Generator",
    description:
      "Turn any chapter or PDF into a practice quiz in under a minute.",
  },
  {
    icon: FileText,
    color: "emerald",
    title: "Document Summarizer",
    description:
      "Drop in lecture slides or a 40-page handout, get the 5 things worth remembering.",
  },
  {
    icon: Languages,
    color: "pink",
    title: "Roman-Urdu Friendly",
    description:
      "Type the way you actually text your classmates — EDUBot understands it fine.",
  },
  {
    icon: Flame,
    color: "violet",
    title: "Study Streaks",
    description:
      "Small daily sessions beat all-night cramming. EDUBot keeps score so you don't have to.",
  },
];

function Features() {
  return (
    <section id="features" className="py-24">
      <Container>
        <SectionTitle
          eyebrow="Features"
          title="Everything between you and a better grade."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            const palette = FEATURE_COLORS[feature.color];

            return (
              <Card key={feature.title} hover>
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${palette.bg} ${palette.text}`}
                >
                  <Icon size={22} />
                </div>

                <h3 className="mt-5 text-lg font-semibold text-slate-900 dark:text-white">
                  {feature.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                  {feature.description}
                </p>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default Features;
