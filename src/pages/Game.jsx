import { useState, useEffect } from "react";
import { hfClient } from "@/api/hfClient";
import { WordStorage } from "@/lib/wordStorage";
import { motion } from "framer-motion";
import WordInput from "../components/game/WordInput";
import WordImage from "../components/game/WordImage";
import ScoreBoard from "../components/game/ScoreBoard";
import WordsHistory from "../components/game/WordsHistory";
import Fireworks from "../components/game/Fireworks";
import SillyAnimation from "../components/game/SillyAnimation";
import BackgroundImages from "../components/game/BackgroundImages";

const POINTS_PER_WORD = 10;

// Common Hebrew words that are clearly real words
// We'll use the LLM to validate any Hebrew word
async function validateAndGetImage(word) {
  const result = await hfClient.integrations.Core.InvokeLLM({
    prompt: `
      You are a tool that checks if a given Hebrew word is a real, common Hebrew word suitable for a 5-year-old child's vocabulary game.

      Word to check: "${word}"

      Rules:
      1. It must be a real Hebrew word (not gibberish or misspelled)
      2. It should be a noun or something that can be visually depicted (animal, object, food, vehicle, nature, etc.)
      3. It should be appropriate for a 5-year-old

      If it IS a valid, illustratable Hebrew word, generate a vivid, child-friendly image description in English for an AI image generator.
      The image should be colorful, cute, simple, and appropriate for children.

      Respond ONLY with valid JSON in this exact format:
      {
        "is_valid": true or false,
        "image_prompt": "a cute colorful [thing] on white background, children's illustration style, vibrant colors" (only if is_valid is true, otherwise null)
      }
    `,
    response_json_schema: {
      type: "object",
      properties: {
        is_valid: { type: "boolean" },
        image_prompt: { type: "string" }
      },
      required: ["is_valid"]
    }
  });
  return result;
}

export default function Game() {
  const [inputWord, setInputWord] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [currentImage, setCurrentImage] = useState(null);
  const [currentWord, setCurrentWord] = useState("");
  const [showFireworks, setShowFireworks] = useState(false);
  const [showSilly, setShowSilly] = useState(false);
  const [savedWords, setSavedWords] = useState([]);
  const [totalPoints, setTotalPoints] = useState(0);
  const [showImage, setShowImage] = useState(false);
  const [focusTrigger, setFocusTrigger] = useState(0);
  // Only words guessed in this session appear in the background
  const [sessionWords, setSessionWords] = useState([]);

  useEffect(() => {
    loadSavedWords();
  }, []);

  const loadSavedWords = async () => {
    const words = await WordStorage.list("-created_date", 200);
    setSavedWords(words);
    const pts = words.reduce((sum, w) => sum + (w.points || POINTS_PER_WORD), 0);
    setTotalPoints(pts);
  };

  const handleSubmit = async () => {
    const word = inputWord.trim();
    if (!word) return;

    // Check if already saved this word
    const alreadySaved = savedWords.find(w => w.word === word);
    if (alreadySaved) {
      // Show existing image, no extra points, don't add to background
      setCurrentWord(word);
      setCurrentImage(alreadySaved.image_url);
      setShowImage(true);
      setInputWord("");
      setFocusTrigger(t => t + 1);
      return;
    }

    setIsLoading(true);
    setShowImage(false);
    setCurrentImage(null);

    try {
      const validation = await validateAndGetImage(word);

      if (validation.is_valid && validation.image_prompt) {
        // Generate image
        const imgResult = await hfClient.integrations.Core.GenerateImage({
          prompt: validation.image_prompt
        });

        const imageUrl = imgResult.url;

        // Save word to IndexedDB
        const savedWord = await WordStorage.create({
          word,
          image_url: imageUrl,
          points: POINTS_PER_WORD
        });

        setSavedWords(prev => [savedWord, ...prev]);
        setSessionWords(prev => [savedWord, ...prev]);
        setTotalPoints(prev => prev + POINTS_PER_WORD);
        setCurrentWord(word);
        setCurrentImage(imageUrl);
        setShowImage(true);
        setShowFireworks(true);
      } else {
        setShowSilly(true);
      }
    } catch (err) {
      console.error('Word processing failed:', err);
      setShowSilly(true);
    }

    setInputWord("");
    setIsLoading(false);
    setFocusTrigger(t => t + 1);
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center px-4 py-6 gap-6 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #667eea 0%, #f093fb 50%, #f5576c 100%)",
        minHeight: "100dvh"
      }}
      dir="rtl"
    >
      {/* Background images from guessed words this session only */}
      <BackgroundImages words={sessionWords} />

      {/* Animated background blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full opacity-20"
            style={{
              width: 150 + i * 60,
              height: 150 + i * 60,
              background: ["#FFD93D", "#6BCB77", "#4D96FF", "#FF6FC8", "#FF6B6B", "#A855F7"][i],
              left: `${10 + i * 15}%`,
              top: `${5 + (i % 3) * 25}%`,
            }}
            animate={{
              x: [0, 20, -10, 0],
              y: [0, -15, 20, 0],
              scale: [1, 1.05, 0.95, 1],
            }}
            transition={{
              duration: 5 + i,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      {/* Header */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative z-10 text-center"
      >
        <motion.h1
          className="text-5xl md:text-7xl font-black text-white drop-shadow-lg"
          style={{ fontFamily: "'Segoe UI', Arial, sans-serif", textShadow: "0 4px 20px rgba(0,0,0,0.3)" }}
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          🌈 כותבים מילים! 🌈
        </motion.h1>
        <p
          className="text-2xl text-white/90 font-bold mt-2 drop-shadow"
          style={{ fontFamily: "'Segoe UI', Arial, sans-serif" }}
        >
          כתוב מילה ותראה מה קורה!
        </p>
      </motion.div>

      {/* Score */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="relative z-10 w-full max-w-md"
      >
        <ScoreBoard totalPoints={totalPoints} wordsCount={savedWords.length} />
      </motion.div>

      {/* Input area */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="relative z-10 w-full max-w-2xl"
      >
        <WordInput
          value={inputWord}
          onChange={setInputWord}
          onSubmit={handleSubmit}
          isLoading={isLoading}
          focusTrigger={focusTrigger}
        />
      </motion.div>

      {/* Word Image display */}
      <motion.div
        className="relative z-10 flex justify-center w-full"
        layout
      >
        <WordImage imageUrl={currentImage} word={currentWord} show={showImage} />
      </motion.div>

      {/* Words history */}
      {savedWords.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="relative z-10 w-full max-w-2xl pb-8"
        >
          <WordsHistory words={savedWords} />
        </motion.div>
      )}

      {/* Overlays */}
      <Fireworks show={showFireworks} onComplete={() => setShowFireworks(false)} />
      <SillyAnimation show={showSilly} onComplete={() => setShowSilly(false)} />
    </div>
  );
}