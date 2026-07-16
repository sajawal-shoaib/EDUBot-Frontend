import { Star } from "lucide-react";

import { Container } from "../ui/container";
import { SectionTitle } from "../ui/section-title";
import { Card } from "../ui/card";
import { getInitials } from "../utils/helpers";

const TESTIMONIALS = [
  {
    name: "Ayesha K.",
    role: "BS Software Eng.",
    quote:
      "EDUBot explained normalization better than my textbook did in three chapters.",
  },
  {
    name: "Hamza R.",
    role: "BS Computer Science",
    quote:
      "The exam predictor called two of the actual quiz questions. Genuinely spooky.",
  },
  {
    name: "Mansoor S.",
    role: "BBA",
    quote:
      "I finally use Roman-Urdu without it misunderstanding what I'm asking.",
  },
];

function Testimonials() {
  return (
    <section id="testimonials" className="py-24">
      <Container>
        <SectionTitle eyebrow="Testimonials" title="Students say it best." />

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <Card key={t.name}>
              <div className="flex gap-1 text-orange-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
                ))}
              </div>

              <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">
                "{t.quote}"
              </p>

              <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4 dark:border-slate-700">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
                  {getInitials(t.name)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    {t.name}
                  </p>
                  <p className="text-xs text-slate-400 dark:text-slate-500">{t.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Testimonials;
