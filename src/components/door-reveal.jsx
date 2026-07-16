import { useEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";

function DoorReveal({ children, storageKey = "edubot_door_reveal" }) {
  const [phase, setPhase] = useState("closed");
  const hasRun = useRef(false);

  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;

    const prefersReducedMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const alreadyPlayed = sessionStorage.getItem(storageKey);

    if (prefersReducedMotion || alreadyPlayed) {
      setPhase("done");
      return;
    }

    sessionStorage.setItem(storageKey, "true");

    const openTimer = setTimeout(() => setPhase("opening"), 350);
    const doneTimer = setTimeout(() => setPhase("done"), 1900);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(doneTimer);
    };
  }, [storageKey]);

  const isOpening = phase === "opening";
  const isDone = phase === "done";
  const contentRevealed = isOpening || isDone;

  return (
    <div className="relative">

      {!isDone && (
        <div className="edubot-door-overlay [perspective:2200px]" aria-hidden="true">
          <div className={`edubot-door edubot-door-left ${isOpening ? "edubot-door-left-open" : ""}`} />
          <div className={`edubot-door edubot-door-right ${isOpening ? "edubot-door-right-open" : ""}`} />
          <div className={`edubot-door-glow ${isOpening ? "edubot-door-glow-visible" : ""}`} />

          <div className={`edubot-door-brand ${isOpening ? "edubot-door-brand-fade" : ""}`}>
            <div className="edubot-door-logo">
              <Sparkles size={28} />
            </div>
            <span className="edubot-door-wordmark">EDUBot</span>
          </div>

          <div className="edubot-door-floor-shadow" />
        </div>
      )}

      <div className={`edubot-reveal-content ${contentRevealed ? "edubot-reveal-content-in" : ""}`}>
        {children}
      </div>

      <style>{`
        .edubot-door-overlay {
          position: fixed;
          inset: 0;
          z-index: 100;
          background: #1e1b4b;
        }

        .edubot-door {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 50%;
          background:
            radial-gradient(circle at 30% 15%, rgba(255,255,255,0.10), transparent 55%),
            linear-gradient(155deg, #312e81 0%, #4338ca 45%, #4f46e5 100%);
          box-shadow: inset 0 0 100px rgba(0,0,0,0.35);
          transform-style: preserve-3d;
          transition: transform 1.4s cubic-bezier(0.76, 0, 0.24, 1);
          will-change: transform;
        }

        /* Embossed panel inset, like a real paneled door */
        .edubot-door::before {
          content: "";
          position: absolute;
          inset: 48px 34px;
          border: 2px solid rgba(255,255,255,0.14);
          border-radius: 14px;
          box-shadow:
            inset 0 0 45px rgba(0,0,0,0.3),
            inset 0 2px 0 rgba(255,255,255,0.08);
        }

        /* Door handle */
        .edubot-door::after {
          content: "";
          position: absolute;
          top: 50%;
          width: 9px;
          height: 84px;
          border-radius: 5px;
          transform: translateY(-50%);
          background: linear-gradient(180deg, #fde68a 0%, #f59e0b 50%, #b45309 100%);
          box-shadow: 0 4px 12px rgba(0,0,0,0.45);
        }

        .edubot-door-left {
          left: 0;
          transform-origin: left center;
          border-right: 1px solid rgba(255,255,255,0.18);
        }

        .edubot-door-left::after {
          right: 50px;
        }

        .edubot-door-right {
          right: 0;
          transform-origin: right center;
          border-left: 1px solid rgba(255,255,255,0.18);
        }

        .edubot-door-right::after {
          left: 50px;
        }

        .edubot-door-left-open {
          transform: rotateY(-112deg);
        }

        .edubot-door-right-open {
          transform: rotateY(112deg);
        }

        .edubot-door-glow {
          position: absolute;
          top: 0;
          bottom: 0;
          left: 50%;
          width: 4px;
          transform: translateX(-50%);
          background: linear-gradient(to bottom, transparent, rgba(255,255,255,0.95), transparent);
          filter: blur(2.5px);
          opacity: 0;
          transition: opacity 0.4s ease 0.1s;
        }

        .edubot-door-glow-visible {
          opacity: 1;
        }

        .edubot-door-brand {
          position: absolute;
          top: 50%;
          left: 50%;
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          transform: translate(-50%, -50%);
          transition: opacity 0.5s ease, transform 0.5s ease;
        }

        .edubot-door-logo {
          display: flex;
          height: 58px;
          width: 58px;
          align-items: center;
          justify-content: center;
          border-radius: 18px;
          background: white;
          color: #4f46e5;
          box-shadow: 0 20px 40px rgba(0,0,0,0.35);
        }

        .edubot-door-wordmark {
          font-size: 15px;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: rgba(255,255,255,0.85);
          text-transform: uppercase;
        }

        .edubot-door-brand-fade {
          opacity: 0;
          transform: translate(-50%, -50%) scale(0.55);
        }

        .edubot-door-floor-shadow {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 70px;
          background: linear-gradient(to top, rgba(0,0,0,0.4), transparent);
        }

        .edubot-reveal-content {
          opacity: 0;
          transform: scale(0.97);
        }

        .edubot-reveal-content-in {
          opacity: 1;
          transform: scale(1);
          transition: opacity 0.9s ease 0.3s, transform 0.9s ease 0.3s;
        }
      `}</style>

    </div>
  );
}

export default DoorReveal;
