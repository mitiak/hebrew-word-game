import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const COLORS = ["#FF6B6B", "#FFD93D", "#6BCB77", "#4D96FF", "#FF6FC8", "#A855F7", "#FB923C"];

function Particle({ color, angle, distance, size, delay }) {
  const rad = (angle * Math.PI) / 180;
  const tx = Math.cos(rad) * distance;
  const ty = Math.sin(rad) * distance;

  return (
    <motion.div
      style={{
        position: "absolute",
        width: size,
        height: size,
        borderRadius: Math.random() > 0.5 ? "50%" : "2px",
        background: color,
        top: "50%",
        left: "50%",
      }}
      initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
      animate={{ x: tx, y: ty, scale: [0, 1, 0.8, 0], opacity: [1, 1, 0.8, 0] }}
      transition={{ duration: 1.2, delay, ease: "easeOut" }}
    />
  );
}

function Burst({ x, y }) {
  const count = 20;
  return (
    <div style={{ position: "absolute", left: x, top: y, pointerEvents: "none" }}>
      {[...Array(count)].map((_, i) => {
        const color = COLORS[Math.floor(Math.random() * COLORS.length)];
        const angle = (360 / count) * i + Math.random() * 10;
        const distance = 60 + Math.random() * 80;
        const size = 8 + Math.random() * 10;
        return (
          <Particle
            key={i}
            color={color}
            angle={angle}
            distance={distance}
            size={size}
            delay={Math.random() * 0.2}
          />
        );
      })}
    </div>
  );
}

export default function Fireworks({ show, onComplete }) {
  const bursts = [
    { x: "20%", y: "30%" },
    { x: "50%", y: "20%" },
    { x: "80%", y: "35%" },
    { x: "30%", y: "60%" },
    { x: "70%", y: "55%" },
    { x: "15%", y: "70%" },
    { x: "85%", y: "65%" },
  ];

  useEffect(() => {
    if (show) {
      const t = setTimeout(() => onComplete?.(), 2500);
      return () => clearTimeout(t);
    }
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 pointer-events-none z-50"
        >
          {bursts.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.15 }}
              style={{ position: "absolute", left: b.x, top: b.y }}
            >
              <Burst x={0} y={0} />
            </motion.div>
          ))}

          {/* Stars flying around */}
          {["⭐", "🌟", "✨", "💫"].map((star, i) => (
            <motion.span
              key={i}
              className="absolute text-5xl"
              style={{ left: `${20 + i * 20}%`, top: "10%" }}
              initial={{ y: 0, opacity: 0, scale: 0 }}
              animate={{ y: [0, -80, -160], opacity: [0, 1, 0], scale: [0, 1.5, 0] }}
              transition={{ duration: 1.5, delay: i * 0.2 }}
            >
              {star}
            </motion.span>
          ))}

          {/* Big success message */}
          <motion.div
            className="absolute inset-0 flex items-start justify-center pt-24"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 1.2, 1], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 2.5, times: [0, 0.2, 0.5, 1] }}
          >
            <div className="bg-white rounded-3xl px-10 py-6 shadow-2xl border-4 border-yellow-400">
              <p
                className="text-5xl font-black text-center text-yellow-500"
                style={{ fontFamily: "'Segoe UI', Arial, sans-serif", direction: "rtl" }}
              >
                🎉 כל הכבוד! 🎉
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}