import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import config from "../config/config";

function Memories() {
  const navigate = useNavigate();
  const { title, memories } = config.memoriesPage;
  
  const imageFiles = import.meta.glob("../assets/images/*");
  const [loadedImages, setLoadedImages] = useState({});

  useEffect(() => {
    const loadImages = async () => {
      const newImages = {};
      for (const memory of memories) {
        const path = `../assets/images/${memory.imgName}`;
        if (imageFiles[path]) {
          const module = await imageFiles[path]();
          newImages[memory.id] = module.default;
        }
      }
      setLoadedImages(newImages);
    };
    loadImages();
  }, [memories]);

  return (
    // UPDATED: Matches Home.jsx style// Example of the first line:
<div className="min-h-[100dvh] flex flex-col items-center py-12 px-4 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 text-center"
      >
        {/* UPDATED: Text is white with drop-shadow */}
        <h1 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg relative inline-block">
          {title}
          <span className="absolute bottom-1 left-0 w-full h-3 bg-pink-400/50 -z-10 transform -rotate-1 rounded-full"></span>
        </h1>
      </motion.div>

      <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center justify-center w-full max-w-6xl pb-20">
        {memories.map((memory, index) => (
          <motion.div
            key={memory.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02, rotate: index % 2 === 0 ? 2 : -2 }}
            className="bg-white p-4 pb-12 shadow-xl rounded-sm w-full max-w-[300px] relative transform transition-all"
          >
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-32 h-8 bg-pink-100/80 shadow-sm rotate-[-2deg] z-10"></div>

            <div className="w-full aspect-[4/5] bg-gray-100 overflow-hidden mb-4 border border-gray-100">
               {loadedImages[memory.id] ? (
                <img 
                  src={loadedImages[memory.id]} 
                  alt={memory.caption} 
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-300">
                  Loading...
                </div>
              )}
            </div>

            <h3 className="text-center font-handwriting text-2xl text-gray-700">
              {memory.caption}
            </h3>
          </motion.div>
        ))}
      </div>
      
      {/* UPDATED: Navigate to /letter as requested */}
      <motion.button 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="mt-8 px-8 py-3 bg-white text-pink-500 rounded-full font-bold shadow-lg hover:bg-gray-100 transition-colors"
        onClick={() => navigate("/letter")} 
      >
        Read Letter
      </motion.button>
    </div>
  );
}

export default Memories;