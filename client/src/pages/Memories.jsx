import React, { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Player } from "@remotion/player";
import config from "../config/config";
import {
  MemoriesVideo,
  FPS,
  getTotalDuration,
} from "../remotion/MemoriesVideo";

const imageFiles = import.meta.glob("../assets/images/*", { eager: true });

const resolveImage = (imgName) => {
  const path = `../assets/images/${imgName}`;
  return imageFiles[path]?.default ?? null;
};

function Memories() {
  const navigate = useNavigate();
  const { title, memories } = config.memoriesPage;

  const photos = useMemo(
    () =>
      memories
        .map((m) => ({
          id: m.id,
          src: resolveImage(m.imgName),
          caption: m.caption,
        }))
        .filter((p) => p.src),
    [memories]
  );

  const durationInFrames = useMemo(
    () => getTotalDuration(photos.length),
    [photos.length]
  );

  const [playerReady, setPlayerReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setPlayerReady(true), 50);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-[100dvh] flex flex-col items-center py-10 px-4 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 text-center"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg relative inline-block">
          {title}
          <span className="absolute bottom-1 left-0 w-full h-3 bg-pink-400/50 -z-10 transform -rotate-1 rounded-full"></span>
        </h1>
      </motion.div>

      {photos.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: playerReady ? 1 : 0, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-3xl mb-10"
        >
          <div className="relative rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10 bg-black">
            <Player
              component={MemoriesVideo}
              inputProps={{ photos }}
              durationInFrames={durationInFrames}
              fps={FPS}
              compositionWidth={1080}
              compositionHeight={1350}
              style={{ width: "100%", aspectRatio: "4 / 5" }}
              controls
              loop
              autoPlay
              clickToPlay
              doubleClickToFullscreen
            />
          </div>
          <p className="text-center text-white/70 text-sm mt-3 italic">
            {photos.length} {photos.length === 1 ? "memory" : "memories"} of us
          </p>
        </motion.div>
      )}

      <div
        className="grid gap-6 md:gap-8 w-full max-w-6xl pb-20"
        style={{
          gridTemplateColumns:
            "repeat(auto-fill, minmax(min(220px, 100%), 1fr))",
        }}
      >
        {photos.map((photo, index) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(index * 0.06, 0.4), duration: 0.5 }}
            viewport={{ once: true, margin: "-50px" }}
            whileHover={{ scale: 1.03, rotate: index % 2 === 0 ? 1.5 : -1.5 }}
            className="bg-white p-3 pb-8 shadow-xl rounded-sm relative justify-self-center w-full max-w-[260px]"
          >
            <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-24 h-6 bg-pink-100/80 shadow-sm rotate-[-2deg] z-10"></div>

            <div className="w-full aspect-[4/5] bg-gray-100 overflow-hidden border border-gray-100">
              <img
                src={photo.src}
                alt={photo.caption}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            <h3 className="text-center font-handwriting text-xl text-gray-700 mt-3 px-2 truncate">
              {photo.caption}
            </h3>
          </motion.div>
        ))}
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="mb-6 px-8 py-3 bg-white text-pink-500 rounded-full font-bold shadow-lg hover:bg-gray-100 transition-colors"
        onClick={() => navigate("/letter")}
      >
        Read Letter
      </motion.button>
    </div>
  );
}

export default Memories;
