import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { useRef, useEffect, useState } from "react";

export default function WordInput({ value, onChange, onSubmit, isLoading, focusTrigger }) {
  const inputRef = useRef(null);
  const [isFocused, setIsFocused] = useState(false);

  // Auto-focus on mount and whenever focusTrigger changes
  useEffect(() => {
    inputRef.current?.focus();
  }, [focusTrigger]);

  // Also focus on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") onSubmit();
  };

  return (
    <div className="flex items-center gap-3 w-full max-w-2xl" dir="rtl">
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder={isFocused ? "" : "כתוב מילה כאן..."}
        disabled={isLoading}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck="false"
        dir="rtl"
        className="flex-1 text-4xl font-black text-center rounded-3xl border-4 border-purple-300 bg-white shadow-lg px-6 py-5 outline-none focus:border-purple-500 transition-all placeholder:text-gray-300 text-gray-800 disabled:opacity-60"
        style={{ fontFamily: "'Segoe UI', Arial, sans-serif", letterSpacing: "0.05em" }}
      />

      <motion.button
        whileHover={{ scale: 1.07, y: -2 }}
        whileTap={{ scale: 0.95 }}
        onClick={onSubmit}
        disabled={isLoading || !value.trim()}
        className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-3xl font-black rounded-3xl px-8 py-5 shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all border-b-4 border-purple-700 whitespace-nowrap flex-shrink-0"
        style={{ fontFamily: "'Segoe UI', Arial, sans-serif" }}
      >
        {isLoading ? (
          <>
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
            >
              ⭐
            </motion.span>
            <span>בודק...</span>
          </>
        ) : (
          <>
            <Search className="w-7 h-7" />
            <span>בדוק!</span>
          </>
        )}
      </motion.button>
    </div>
  );
}