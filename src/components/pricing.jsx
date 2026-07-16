import { Link } from "react-router-dom";
import { Check, Star } from "lucide-react";

import { Container } from "../ui/container";
import { SectionTitle } from "../ui/section-title";
import Button from "../ui/button";
import { ROUTES } from "../constants/routes";

const PLANS = [
  {
    name: "Free",
    price: "Rs 0",
    period: "/forever",
    features: ["Unlimited AI chat", "5 quizzes / month", "Basic summarizer"],
    cta: "Get Started",
    featured: false,
  },
  {
    name: "Pro",
    price: "Rs 499",
    period: "/month",
    features: [
      "Everything in Free",
      "Unlimited quizzes",
      "Exam predictor",
      "Priority responses",
    ],
    cta: "Go Pro",
    featured: true,
  },
  {
    name: "Premium",
    price: "Rs 999",
    period: "/month",
    features: [
      "Everything in Pro",
      "Advanced study analytics",
      "Unlimited document uploads",
      "1-on-1 priority support",
    ],
    cta: "Go Premium",
    featured: false,
  },
];

function Pricing() {
  return (
    <section id="pricing" className="py-24">
      <Container>
        <SectionTitle eyebrow="Pricing" title="Simple pricing, real value." />

        <div className="mx-auto mt-16 grid max-w-5xl items-start gap-6 sm:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={
                plan.featured
                  ? "relative rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 p-8 shadow-xl shadow-indigo-500/25 ring-1 ring-white/10 sm:-translate-y-3"
                  : "rounded-2xl border border-slate-200 bg-white p-8 dark:border-slate-700 dark:bg-slate-800"
              }
            >
              {plan.featured && (
                <span className="absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-semibold text-indigo-600 shadow">
                  <Star size={12} fill="currentColor" strokeWidth={0} />
                  Most Popular
                </span>
              )}

              <p
                className={
                  plan.featured
                    ? "text-sm font-semibold text-indigo-100"
                    : "text-sm font-semibold text-slate-500 dark:text-slate-400"
                }
              >
                {plan.name}
              </p>

              <p className={plan.featured ? "mt-3 text-white" : "mt-3 text-slate-900 dark:text-white"}>
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className={plan.featured ? "text-indigo-200" : "text-slate-400 dark:text-slate-500"}>
                  {plan.period}
                </span>
              </p>

              <ul className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className={
                      plan.featured
                        ? "flex items-center gap-2 text-sm text-indigo-50"
                        : "flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300"
                    }
                  >
                    <Check
                      size={16}
                      className={plan.featured ? "text-emerald-300" : "text-emerald-500"}
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link to={ROUTES.REGISTER}>
                <Button
                  variant={plan.featured ? "secondary" : "outline"}
                  className={plan.featured ? "mt-8 w-full bg-white text-indigo-600 hover:bg-indigo-50" : "mt-8 w-full"}
                >
                  {plan.cta}
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Pricing;
