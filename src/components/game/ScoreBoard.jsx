import { motion } from "framer-motion";
import { Star, Trophy } from "lucide-react";

export default function ScoreBoard({ totalPoints, wordsCount }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-4 justify-center flex-wrap"
      dir="rtl"
    >
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="flex items-center gap-2 bg-white rounded-2xl px-5 py-3 shadow-lg border-2 border-yellow-300"
      >
        <Trophy className="w-6 h-6 text-yellow-500" />
        <span className="text-xl font-black text-gray-800">
          {totalPoints} נקודות
        </span>
      </motion.div>

      <motion.div
        whileHover={{ scale: 1.05 }}
        className="flex items-center gap-2 bg-white rounded-2xl px-5 py-3 shadow-lg border-2 border-purple-300"
      >
        <Star className="w-6 h-6 text-purple-500" fill="currentColor" />
        <span className="text-xl font-black text-gray-800">
          {wordsCount} מילים
        </span>
      </motion.div>
    </motion.div>
  );
}