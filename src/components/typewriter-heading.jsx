import { useEffect, useState } from "react";

function TypewriterHeading({
  text,
  highlight,
  as: Tag = "h1",
  className = "",
  speed = 45,
  startDelay = 300,
}) {
  const [count, setCount] = useState(0);

  const highlightStart = highlight ? text.indexOf(highlight) : -1;
  const highlightEnd = highlightStart >= 0 ? highlightStart + highlight.length : -1;

  useEffect(() => {
    let intervalId;

    const startTimer = setTimeout(() => {
      intervalId = setInterval(() => {
        setCount((prev) => {
          if (prev >= text.length) {
            clearInterval(intervalId);
            return prev;
          }
          return prev + 1;
        });
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(startTimer);
      clearInterval(intervalId);
    };
  }, [text, speed, startDelay]);

  const typed = text.slice(0, count);

  let before = typed;
  let mid = "";
  let after = "";

  if (highlightStart >= 0) {
    before = typed.slice(0, Math.min(count, highlightStart));
    mid = typed.slice(Math.min(count, highlightStart), Math.min(count, highlightEnd));
    after = typed.slice(Math.min(count, highlightEnd));
  }

  return (
    <div className="relative grid">

      <Tag className={`${className} invisible [grid-area:1/1]`} aria-hidden="true">
        {text}
      </Tag>

      <Tag className={`${className} [grid-area:1/1]`} aria-label={text}>
        <span aria-hidden="true">
          {before}
          {mid && <span className="edubot-typewriter-gradient">{mid}</span>}
          {after}
          <span className="edubot-typewriter-caret">|</span>
        </span>
      </Tag>

      <style>{`
        .edubot-typewriter-gradient {
          background-image: linear-gradient(90deg, #4f46e5, #a855f7, #ec4899, #4f46e5);
          background-size: 300% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: edubot-gradient-shift 4s linear infinite;
        }

        .edubot-typewriter-caret {
          display: inline-block;
          margin-left: 2px;
          width: 3px;
          color: #4f46e5;
          animation: edubot-caret-blink 0.9s steps(1) infinite;
        }

        @keyframes edubot-gradient-shift {
          0% { background-position: 0% 50%; }
          100% { background-position: 300% 50%; }
        }

        @keyframes edubot-caret-blink {
          0%, 45% { opacity: 1; }
          50%, 95% { opacity: 0; }
          100% { opacity: 1; }
        }

        @media (prefers-reduced-motion: reduce) {
          .edubot-typewriter-gradient {
            animation: none;
            background-position: 0% 50%;
          }
          .edubot-typewriter-caret {
            animation: none;
          }
        }
      `}</style>

    </div>
  );
}

export default TypewriterHeading;
