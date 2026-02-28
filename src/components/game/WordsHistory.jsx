import { motion, AnimatePresence } from "framer-motion";

export default function WordsHistory({ words }) {
  if (!words || words.length === 0) return null;

  return (
    <div className="w-full max-w-2xl" dir="rtl">
      <h3
        className="text-2xl font-black text-white text-center mb-4 drop-shadow"
        style={{ fontFamily: "'Segoe UI', Arial, sans-serif" }}
      >
        🌟 המילים שלי
      </h3>
      <div className="flex flex-wrap gap-3 justify-center">
        <AnimatePresence>
          {words.map((w, i) => (
            <motion.div
              key={w.id || i}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 20, delay: i * 0.05 }}
              className="flex items-center gap-2 bg-white rounded-2xl px-4 py-2 shadow-md border-2 border-white/50"
            >
              {w.image_url && (
                <img
                  src={w.image_url}
                  alt={w.word}
                  className="w-10 h-10 rounded-xl object-cover"
                />
              )}
              <span
                className="text-xl font-black text-gray-800"
                style={{ fontFamily: "'Segoe UI', Arial, sans-serif" }}
              >
                {w.word}
              </span>
              <span className="text-sm font-bold text-purple-500">+{w.points || 10}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}