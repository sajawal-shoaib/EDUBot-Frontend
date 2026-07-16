import { Link } from "react-router-dom";
import { ArrowRight, MessageSquare, FileText, Brain, BookOpen } from "lucide-react";

import { Container } from "../ui/container";
import Badge from "../ui/badge";
import Button from "../ui/button";
import { ROUTES } from "../constants/routes";
import TypewriterHeading from "./typewriter-heading";
import Mascot from "./mascot";

const AVATAR_COLORS = ["bg-orange-400", "bg-pink-400", "bg-indigo-500", "bg-cyan-400"];

const FLOATING_CARDS = [
  {
    label: "AI Chat",
    sublabel: "Ask anything",
    icon: MessageSquare,
    color: "text-indigo-600",
    bg: "bg-indigo-100 dark:bg-indigo-500/20",
    position: "left-0 top-6 -translate-x-1/4",
  },
  {
    label: "Notes",
    sublabel: "Smart notes",
    icon: FileText,
    color: "text-emerald-600",
    bg: "bg-emerald-100 dark:bg-emerald-500/20",
    position: "right-0 top-2 translate-x-1/4",
  },
  {
    label: "Quiz",
    sublabel: "Generate quiz",
    icon: Brain,
    color: "text-orange-600",
    bg: "bg-orange-100 dark:bg-orange-500/20",
    position: "left-0 bottom-10 -translate-x-1/3",
  },
  {
    label: "Resources",
    sublabel: "Study materials",
    icon: BookOpen,
    color: "text-pink-600",
    bg: "bg-pink-100 dark:bg-pink-500/20",
    position: "right-0 bottom-6 translate-x-1/3",
  },
];

function Hero() {
  return (
    <section className="overflow-hidden bg-gradient-to-b from-indigo-50/60 to-indigo-50/60 pb-20 pt-16 dark:from-indigo-950/40 dark:to-indigo-950/20 lg:pt-24">
      <Container className="grid items-center gap-16 lg:grid-cols-2">

        <div>
          <Badge color="indigo">Your AI Study Companion</Badge>

          <TypewriterHeading
            as="h1"
            text={"Learn Smarter,\nAchieve More"}
            highlight="Achieve More"
            className="mt-6 whitespace-pre-line text-5xl font-bold leading-[1.1] text-slate-900 dark:text-white lg:text-6xl"
            startDelay={1600}
          />

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            EDUBot is your AI-powered assistant built for university
            students. Get instant help, study better, and stay ahead in
            your academics.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Link to={ROUTES.REGISTER}>
              <Button size="lg" icon={ArrowRight} className="flex-row-reverse">
                Get Started Free
              </Button>
            </Link>
            <a
              href="#features"
              className="text-sm font-semibold text-slate-700 transition hover:text-indigo-600 dark:text-slate-200"
            >
              Explore Features
            </a>
          </div>

          <div className="mt-10 flex items-center gap-3">
            <div className="flex -space-x-2">
              {AVATAR_COLORS.map((color, i) => (
                <div
                  key={i}
                  className={`h-8 w-8 rounded-full border-2 border-white dark:border-slate-900 ${color}`}
                />
              ))}
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              <span className="font-bold text-slate-900 dark:text-white">10K+</span>{" "}
              <br className="sm:hidden" />
              Students are already using EDUBot
            </p>
          </div>
        </div>

        <div className="relative flex items-center justify-center py-10">
          <Mascot size={210} />

          {FLOATING_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className={`absolute hidden w-36 rounded-xl bg-white p-3 shadow-lg dark:bg-slate-800 sm:block ${card.position}`}
              >
                <div className="flex items-center gap-2">
                  <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${card.bg} ${card.color}`}>
                    <Icon size={16} />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-slate-900 dark:text-white">
                      {card.label}
                    </p>
                    <p className="truncate text-[11px] text-slate-400 dark:text-slate-500">
                      {card.sublabel}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </Container>
    </section>
  );
}

export default Hero;
