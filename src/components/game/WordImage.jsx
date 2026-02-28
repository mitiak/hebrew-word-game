import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function WordImage({ imageUrl, word, show }) {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <AnimatePresence>
      {show && imageUrl && (
        <motion.div
          key={word}
          initial={{ scale: 0, rotate: -10, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="flex flex-col items-center gap-4"
        >
          <motion.div
            className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white"
            style={{ width: 340, height: 340 }}
            animate={{ boxShadow: ["0 0 0px #FFD93D", "0 0 40px #FFD93D", "0 0 0px #FFD93D"] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            {!imgLoaded && (
              <div className="absolute inset-0 flex items-center justify-center bg-yellow-50">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="text-5xl"
                >
                  ⭐
                </motion.div>
              </div>
            )}
            <img
              src={imageUrl}
              alt={word}
              className="w-full h-full object-cover"
              onLoad={() => setImgLoaded(true)}
              style={{ display: imgLoaded ? "block" : "none" }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl px-8 py-3 shadow-lg border-2 border-green-300"
          >
            <p
              className="text-4xl font-black text-green-600 text-center tracking-wide"
              style={{ fontFamily: "'Segoe UI', Arial, sans-serif", direction: "rtl" }}
            >
              {word} ✅
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}