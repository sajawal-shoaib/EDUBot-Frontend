/**
 * <Mascot size={220} />
 * <Mascot size={140} animated={false} />
 *
 * Hand-built SVG stand-in for the mockup's robot mascot — a white
 * rounded body, a dark graduation cap with a gold tassel, and two
 * cyan eyes. Used in the hero (larger) and the About section
 * (smaller, static).
 */
function Mascot({ size = 200, animated = true, className = "" }) {
  return (
    <div
      className={`edubot-mascot ${animated ? "edubot-mascot-float" : ""} ${className}`}
      style={{ width: size, height: size * 1.15 }}
    >
      <svg viewBox="0 0 200 230" xmlns="http://www.w3.org/2000/svg" className="h-full w-full">

        <ellipse cx="100" cy="205" rx="55" ry="10" fill="#1e1b4b" opacity="0.08" />

        <path
          d="M100 30 L155 58 L100 86 L45 58 Z"
          fill="#1e1b4b"
        />
        <rect x="70" y="70" width="60" height="20" rx="10" fill="#312e81" />
        <circle cx="100" cy="58" r="6" fill="#f59e0b" />
        <path
          d="M132 62 L146 95"
          stroke="#f59e0b"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="147" cy="99" r="6" fill="#f59e0b" />

        <rect
          x="34"
          y="86"
          width="132"
          height="128"
          rx="52"
          fill="#ffffff"
          stroke="#e2e8f0"
          strokeWidth="2"
        />

        <circle cx="34" cy="142" r="11" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />
        <circle cx="166" cy="142" r="11" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />

        <circle cx="79" cy="145" r="13" fill="#22d3ee" />
        <circle cx="121" cy="145" r="13" fill="#22d3ee" />
        <circle cx="75" cy="140" r="3.5" fill="#ffffff" />
        <circle cx="117" cy="140" r="3.5" fill="#ffffff" />

        <path
          d="M89 176 Q100 185 111 176"
          stroke="#cbd5e1"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />
      </svg>

      <style>{`
        .edubot-mascot-float {
          animation: edubot-mascot-bob 4s ease-in-out infinite;
        }

        @keyframes edubot-mascot-bob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        @media (prefers-reduced-motion: reduce) {
          .edubot-mascot-float {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}

export default Mascot;
