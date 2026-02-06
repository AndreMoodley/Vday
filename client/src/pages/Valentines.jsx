import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import config from "../config/config";

// Helper to generate random confetti
const generateConfetti = (count) => {
  return Array.from({ length: count }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: -Math.random() * 100,
    color: ["#FFC0CB", "#FF69B4", "#FF1493", "#FFF"][Math.floor(Math.random() * 4)],
    delay: Math.random() * 5,
    duration: 3 + Math.random() * 2,
  }));
};

function Valentines() {
  const navigate = useNavigate();
  const { title, buttonText } = config.valentinesPage;
  const [confetti, setConfetti] = useState([]);

  useEffect(() => {
    setConfetti(generateConfetti(50));
  }, []);

  const handleEnvelopeClick = () => {
    navigate("/memories");
  };

  return (
    // UPDATED: Matches Home.jsx style (min-h-[100dvh], bg-black/20)// Example of the first line:
<div className="min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden relative">
      {/* Confetti Layer */}
      {confetti.map((piece) => (
        <motion.div
          key={piece.id}
          className="absolute w-3 h-3 rounded-sm z-0"
          style={{ 
            backgroundColor: piece.color,
            left: `${piece.x}%`,
            top: -20,
          }}
          animate={{
            y: ["0vh", "120vh"],
            rotate: [0, 360],
          }}
          transition={{
            duration: piece.duration,
            repeat: Infinity,
            delay: piece.delay,
            ease: "linear",
          }}
        />
      ))}

      <motion.h1 
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, type: "spring" }}
        // UPDATED: Text is white with drop-shadow to pop against the background
        className="text-5xl md:text-7xl font-bold text-white mb-12 z-10 text-center drop-shadow-lg font-bubbly"
      >
        {title}
      </motion.h1>

      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="cursor-pointer z-10 flex flex-col items-center"
        onClick={handleEnvelopeClick}
      >
        <div className="relative w-64 h-48 bg-pink-200 rounded-lg shadow-xl flex items-center justify-center border-b-4 border-pink-300">
          <div className="absolute top-0 w-0 h-0 border-l-[128px] border-l-transparent border-r-[128px] border-r-transparent border-t-[100px] border-t-pink-300 transform origin-top hover:scale-y-90 transition-transform"></div>
          <div className="z-20 w-12 h-12 bg-red-500 rounded-full flex items-center justify-center shadow-md border-2 border-red-600 mt-[-20px]">
            <span className="text-white text-xl">♥</span>
          </div>
        </div>
        
        {/* UPDATED: Text is white */}
        <p className="mt-6 text-white font-handwriting text-xl animate-bounce drop-shadow-md">
          {buttonText}
        </p>
      </motion.div>
    </div>
  );
}

export default Valentines;