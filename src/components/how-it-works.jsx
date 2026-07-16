import { MessageSquare, Sparkles, TrendingUp } from "lucide-react";

import { Container } from "../ui/container";
import { SectionTitle } from "../ui/section-title";

const STEPS = [
  {
    icon: MessageSquare,
    title: "Ask your question",
    description: "Type it in English or Roman-Urdu, or upload a PDF.",
  },
  {
    icon: Sparkles,
    title: "EDUBot studies it with you",
    description: "Get a clear explanation, not just a copy-pasted answer.",
  },
  {
    icon: TrendingUp,
    title: "Track your progress",
    description: "Turn answers into notes, quizzes, and a visible study streak.",
  },
];

function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24">
      <Container>
        <SectionTitle eyebrow="How It Works" title="Three steps to less exam panic." />

        <div className="mt-16 grid gap-12 sm:grid-cols-3">
          {STEPS.map((step) => {
            const Icon = step.icon;

            return (
              <div key={step.title} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300">
                  <Icon size={24} />
                </div>

                <h3 className="mt-5 font-semibold text-slate-900 dark:text-white">
                  {step.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default HowItWorks;
