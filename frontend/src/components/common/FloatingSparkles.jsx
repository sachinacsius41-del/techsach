
const snow = Array.from({ length: 45 }, (_, i) => ({
  id: `snow-${i}`,
  left: `${(i * 43.71) % 100}%`,
  delay: `${-((i * 1.37) % 18)}s`,
  duration: `${10 + (i % 12)}s`,
  size: `${3 + (i % 4) * 1.5}px`,
  drift: `${i % 2 === 0 ? 1 : -1}${15 + (i % 5) * 9}px`,
  opacity: 0.3 + (i % 5) * 0.1,
  type: "snow",
}));

const fire = Array.from({ length: 28 }, (_, i) => ({
  id: `fire-${i}`,
  left: `${(i * 57.31) % 100}%`,
  delay: `${-((i * 0.83) % 12)}s`,
  duration: `${7 + (i % 8)}s`,
  size: `${2 + (i % 3) * 1.2}px`,
  drift: `${i % 2 === 0 ? 1 : -1}${12 + (i % 5) * 8}px`,
  opacity: 0.4 + (i % 4) * 0.12,
  type: "fire",
}));

const particles = [...snow, ...fire];

export default function FloatingSparkles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      <style>{`
        @keyframes techsachSnowFall {
          0% {
            transform: translate3d(0, -8vh, 0) rotate(0deg);
            opacity: 0;
          }
          15% { opacity: var(--particle-opacity); }
          50% {
            transform: translate3d(var(--particle-drift), 50vh, 0) rotate(180deg);
          }
          100% {
            transform: translate3d(0, 110vh, 0) rotate(360deg);
            opacity: 0;
          }
        }

        @keyframes techsachFireRise {
          0% {
            transform: translate3d(0, 12vh, 0) scale(0.4);
            opacity: 0;
          }
          15% { opacity: var(--particle-opacity); }
          50% {
            transform: translate3d(var(--particle-drift), -50vh, 0) scale(1.1);
          }
          100% {
            transform: translate3d(0, -115vh, 0) scale(0.3);
            opacity: 0;
          }
        }

        .techsach-snow {
          animation: techsachSnowFall var(--particle-duration) linear var(--particle-delay) infinite;
        }

        .techsach-fire {
          animation: techsachFireRise var(--particle-duration) ease-in-out var(--particle-delay) infinite;
        }

        @media (max-width: 640px) {
          .techsach-particle:nth-child(3n) {
            display: none;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .techsach-particle {
            display: none !important;
            animation: none !important;
          }
        }
      `}</style>

      {particles.map((particle) => (
        <span
          key={particle.id}
          className={`techsach-particle techsach-${particle.type} absolute block rounded-full`}
          style={{
            left: particle.left,
            ...(particle.type === "snow"
              ? { top: "-10px" }
              : { bottom: "-10px" }),
            width: particle.size,
            height: particle.size,
            opacity: particle.opacity,
            background:
              particle.type === "snow"
                ? "radial-gradient(circle at 35% 30%, #FFFFFF, #DCEEFF 70%, #A9CDEB)"
                : "radial-gradient(circle at 35% 30%, #FFF8D9, #FFC16A 55%, #F07832)",
            boxShadow:
              particle.type === "snow"
                ? "0 0 6px rgba(190,220,255,0.65)"
                : "0 0 7px rgba(255,170,70,0.6), 0 0 13px rgba(255,120,40,0.2)",
            filter: particle.type === "snow" ? "blur(0.3px)" : "blur(0.2px)",
            "--particle-duration": particle.duration,
            "--particle-delay": particle.delay,
            "--particle-drift": particle.drift,
            "--particle-opacity": particle.opacity,
            willChange: "transform, opacity",
          }}
        />
      ))}
    </div>
  );
}
