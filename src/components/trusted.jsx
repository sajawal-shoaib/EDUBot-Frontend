import { GraduationCap } from "lucide-react";

import { Container } from "../ui/container";

const SCHOOLS = [
  "Riverside University",
  "Lincoln High School",
  "Bright Path Academy",
  "Northgate College",
  "Summit Learning Co-op",
];

const MARQUEE_ITEMS = [...SCHOOLS, ...SCHOOLS];

function Trusted() {
  return (
    <section className="relative overflow-hidden border-y border-slate-100 bg-gradient-to-b from-white to-slate-50 py-14 dark:border-slate-700 dark:from-slate-900 dark:to-slate-900">

      <Container>
        <p className="text-center text-sm font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
          Trusted by students and educators at
        </p>
      </Container>

      <div
        className="relative mt-8 w-full [perspective:1000px]"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
        }}
      >
        <div className="edubot-marquee-track flex w-max items-center gap-6">
          {MARQUEE_ITEMS.map((school, index) => (
            <div
              key={`${school}-${index}`}
              className="edubot-marquee-card group flex flex-shrink-0 items-center gap-3 rounded-2xl border border-slate-200 bg-white px-6 py-4 shadow-sm dark:border-slate-700 dark:bg-slate-800"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300">
                <GraduationCap size={20} />
              </div>
              <span className="whitespace-nowrap text-lg font-semibold text-slate-500 transition group-hover:text-slate-900 dark:text-slate-400 dark:group-hover:text-white">
                {school}
              </span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .edubot-marquee-track {
          animation: edubot-marquee-scroll 30s linear infinite;
          transform-style: preserve-3d;
        }

        .edubot-marquee-track:hover {
          animation-play-state: paused;
        }

        .edubot-marquee-card {
          transform: rotateX(8deg);
          transition: transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease;
        }

        .edubot-marquee-card:hover {
          transform: rotateX(0deg) translateY(-4px) scale(1.04);
          box-shadow: 0 20px 30px -12px rgba(79, 70, 229, 0.25);
          border-color: rgb(199 210 254);
        }

        @keyframes edubot-marquee-scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .edubot-marquee-track {
            animation: none;
          }
        }
      `}</style>

    </section>
  );
}

export default Trusted;
