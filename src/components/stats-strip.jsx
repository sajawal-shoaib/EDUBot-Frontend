import { Container } from "../ui/container";

const STATS = [
  { value: "10K+", label: "Active Students" },
  { value: "500+", label: "Study Resources" },
  { value: "95%", label: "Satisfaction Rate" },
  { value: "24/7", label: "AI Support" },
];

/**
 * Replaces the old trusted-marquee section. A simple, calm stats row
 * on the same light lavender background as the hero, so the two
 * blend into one visual block.
 */
function StatsStrip() {
  return (
    <section className="bg-indigo-50/60 pb-20 dark:bg-indigo-950/20">
      <Container>
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
          Trusted by students everywhere
        </p>

        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">

          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-white/70 px-6 py-6 text-center shadow-sm backdrop-blur dark:bg-slate-800/60"
            >
              <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default StatsStrip;
