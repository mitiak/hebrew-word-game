import { motion, AnimatePresence } from "framer-motion";

const SILLY_EMOJIS = ["🤪", "😜", "🙃", "😵", "🤯", "👾", "🫠", "😂", "🤡", "🎪"];

export default function SillyAnimation({ show, onComplete }) {
  return (
    <AnimatePresence onExitComplete={onComplete}>
      {show && (
        <motion.div
          key="silly"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 flex items-center justify-center z-40 pointer-events-none"
        >
          <motion.div
            initial={{ scale: 0, rotate: 0 }}
            animate={{
              scale: [0, 1.4, 0.9, 1.2, 1],
              rotate: [0, -15, 15, -10, 10, 0],
            }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col items-center gap-4"
          >
            <motion.div
              animate={{
                y: [0, -20, 0, -15, 0],
                rotate: [0, 10, -10, 8, 0],
              }}
              transition={{ duration: 0.8, repeat: 2, repeatDelay: 0.1 }}
              className="text-9xl select-none"
            >
              {SILLY_EMOJIS[Math.floor(Math.random() * SILLY_EMOJIS.length)]}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-3xl px-8 py-4 shadow-2xl border-4 border-yellow-300"
            >
              <p className="text-3xl font-black text-center" style={{ fontFamily: "'Segoe UI', Arial, sans-serif", direction: "rtl" }}>
                אופס! נסה שוב! 🤷
              </p>
            </motion.div>
          </motion.div>

          {/* Flying emojis in background */}
          {[...Array(8)].map((_, i) => (
            <motion.span
              key={i}
              className="absolute text-5xl pointer-events-none select-none"
              style={{
                left: `${10 + i * 12}%`,
                top: `${20 + (i % 3) * 20}%`,
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: [0, 1, 1, 0],
                scale: [0, 1, 1, 0],
                y: [0, -30, -60, -100],
                rotate: [0, i % 2 === 0 ? 180 : -180],
              }}
              transition={{
                duration: 1.5,
                delay: 0.1 * i,
                ease: "easeOut",
              }}
            >
              {SILLY_EMOJIS[(i + 3) % SILLY_EMOJIS.length]}
            </motion.span>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}