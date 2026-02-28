import { motion, AnimatePresence } from "framer-motion";
import { useMemo } from "react";

// Predefined positions so images are scattered nicely and don't cluster
const POSITIONS = [
  { left: "2%",  top: "5%"  },
  { left: "80%", top: "3%"  },
  { left: "45%", top: "2%"  },
  { left: "15%", top: "30%" },
  { left: "72%", top: "25%" },
  { left: "90%", top: "50%" },
  { left: "5%",  top: "55%" },
  { left: "60%", top: "60%" },
  { left: "30%", top: "72%" },
  { left: "85%", top: "75%" },
  { left: "50%", top: "85%" },
  { left: "10%", top: "85%" },
  { left: "38%", top: "45%" },
  { left: "65%", top: "42%" },
  { left: "22%", top: "58%" },
  { left: "77%", top: "88%" },
];

export default function BackgroundImages({ words }) {
  const wordsWithImages = useMemo(
    () => words.filter(w => w.image_url).slice(0, POSITIONS.length),
    [words]
  );

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <AnimatePresence>
        {wordsWithImages.map((word, i) => {
          const pos = POSITIONS[i % POSITIONS.length];
          return (
            <motion.div
              key={word.id}
              initial={{ scale: 0, opacity: 0, rotate: -20 }}
              animate={{
                scale: 1,
                opacity: 0.45,
                rotate: (i % 2 === 0 ? 1 : -1) * (5 + (i % 4) * 3),
              }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 20, delay: i * 0.05 }}
              style={{
                position: "absolute",
                left: pos.left,
                top: pos.top,
                width: 90,
                height: 90,
              }}
            >
              <motion.div
                animate={{
                  y: [0, -8, 0, 6, 0],
                  rotate: [(i % 2 === 0 ? 1 : -1) * (5 + (i % 4) * 3), (i % 2 === 0 ? 1 : -1) * (5 + (i % 4) * 3) + 3, (i % 2 === 0 ? 1 : -1) * (5 + (i % 4) * 3)],
                }}
                transition={{
                  duration: 4 + i * 0.3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.4,
                }}
                className="w-full h-full"
              >
                <img
                  src={word.image_url}
                  alt={word.word}
                  className="w-full h-full object-cover rounded-2xl shadow-lg"
                  style={{ border: "3px solid rgba(255,255,255,0.5)" }}
                />
              </motion.div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}