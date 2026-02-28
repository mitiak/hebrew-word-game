import { useEffect, useRef } from "react";

export default function FireworksAnimation({ onComplete }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const colors = ["#FF6B6B", "#FFD93D", "#6BCB77", "#4D96FF", "#FF6FC8", "#A855F7"];
    const particles = [];

    for (let i = 0; i < 80; i++) {
      const particle = document.createElement("div");
      const color = colors[Math.floor(Math.random() * colors.length)];
      const size = Math.random() * 12 + 6;
      const startX = Math.random() * 100;
      const startY = Math.random() * 40 + 20;

      particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        border-radius: ${Math.random() > 0.5 ? "50%" : "2px"};
        left: ${startX}%;
        top: ${startY}%;
        pointer-events: none;
        transform: scale(0);
        animation: firework-particle ${Math.random() * 1 + 0.8}s ease-out ${Math.random() * 0.4}s forwards;
      `;
      container.appendChild(particle);
      particles.push(particle);
    }

    const timer = setTimeout(() => {
      particles.forEach((p) => p.remove());
      onComplete?.();
    }, 2800);

    return () => {
      clearTimeout(timer);
      particles.forEach((p) => p.remove());
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-50 overflow-hidden"
    >
      <style>{`
        @keyframes firework-particle {
          0% { transform: scale(0) translate(0, 0); opacity: 1; }
          60% { opacity: 1; }
          100% {
            transform: scale(1) translate(
              calc((var(--tx, 0) * 1px)),
              calc((var(--ty, 0) * 1px))
            );
            opacity: 0;
          }
        }
        @keyframes firework-particle {
          0% { transform: scale(0); opacity: 1; top: 50%; }
          100% {
            transform: scale(1) translateY(-200px) rotate(${Math.random() * 720}deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}