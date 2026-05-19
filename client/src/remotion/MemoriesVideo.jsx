import React from "react";
import {
  AbsoluteFill,
  Sequence,
  Img,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
} from "remotion";

export const FPS = 30;
export const SECONDS_PER_PHOTO = 4;
export const FRAMES_PER_PHOTO = FPS * SECONDS_PER_PHOTO;
export const CROSSFADE_FRAMES = 20;

export const getTotalDuration = (photoCount) =>
  Math.max(FRAMES_PER_PHOTO, photoCount * FRAMES_PER_PHOTO);

const PAN_PRESETS = [
  { from: [1.0, 0, 0], to: [1.15, -3, -2] },
  { from: [1.1, 2, 1], to: [1.0, -1, 2] },
  { from: [1.0, -2, 2], to: [1.18, 2, -1] },
  { from: [1.15, 1, -2], to: [1.02, -2, 1] },
];

const PhotoScene = ({ src, caption, index, isLast }) => {
  const frame = useCurrentFrame();
  const preset = PAN_PRESETS[index % PAN_PRESETS.length];

  const fadeIn = interpolate(frame, [0, CROSSFADE_FRAMES], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fadeOut = isLast
    ? 1
    : interpolate(
        frame,
        [FRAMES_PER_PHOTO - CROSSFADE_FRAMES, FRAMES_PER_PHOTO],
        [1, 0],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
      );

  const opacity = Math.min(fadeIn, fadeOut);

  const progress = interpolate(frame, [0, FRAMES_PER_PHOTO], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.ease),
  });

  const scale = interpolate(progress, [0, 1], [preset.from[0], preset.to[0]]);
  const translateX = interpolate(progress, [0, 1], [preset.from[1], preset.to[1]]);
  const translateY = interpolate(progress, [0, 1], [preset.from[2], preset.to[2]]);

  const captionFadeIn = interpolate(frame, [10, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const captionFadeOut = isLast
    ? 1
    : interpolate(
        frame,
        [FRAMES_PER_PHOTO - 25, FRAMES_PER_PHOTO - 5],
        [1, 0],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
      );
  const captionOpacity = Math.min(captionFadeIn, captionFadeOut);
  const captionY = interpolate(captionFadeIn, [0, 1], [12, 0]);

  return (
    <AbsoluteFill style={{ opacity, backgroundColor: "#1a0008" }}>
      <AbsoluteFill
        style={{
          transform: `scale(${scale}) translate(${translateX}%, ${translateY}%)`,
        }}
      >
        <Img
          src={src}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.15) 35%, rgba(0,0,0,0) 60%)",
        }}
      />

      {caption ? (
        <AbsoluteFill
          style={{
            justifyContent: "flex-end",
            alignItems: "center",
            paddingBottom: "8%",
          }}
        >
          <div
            style={{
              opacity: captionOpacity,
              transform: `translateY(${captionY}px)`,
              color: "white",
              fontSize: "min(6vw, 42px)",
              fontWeight: 600,
              textAlign: "center",
              padding: "0 24px",
              letterSpacing: "0.02em",
              textShadow: "0 2px 12px rgba(0,0,0,0.6)",
              fontFamily:
                "'Caveat', 'Brush Script MT', cursive, system-ui, sans-serif",
            }}
          >
            {caption}
          </div>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

export const MemoriesVideo = ({ photos }) => {
  const { durationInFrames } = useVideoConfig();

  if (!photos || photos.length === 0) {
    return (
      <AbsoluteFill
        style={{
          backgroundColor: "#1a0008",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
        }}
      >
        No memories yet
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#1a0008" }}>
      {photos.map((photo, index) => (
        <Sequence
          key={photo.id ?? index}
          from={index * FRAMES_PER_PHOTO}
          durationInFrames={FRAMES_PER_PHOTO + CROSSFADE_FRAMES}
        >
          <PhotoScene
            src={photo.src}
            caption={photo.caption}
            index={index}
            isLast={index === photos.length - 1}
          />
        </Sequence>
      ))}

      <ProgressBar count={photos.length} totalFrames={durationInFrames} />
    </AbsoluteFill>
  );
};

const ProgressBar = ({ count, totalFrames }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, totalFrames], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ justifyContent: "flex-start", pointerEvents: "none" }}>
      <div
        style={{
          display: "flex",
          gap: 6,
          padding: "16px 20px",
          width: "100%",
        }}
      >
        {Array.from({ length: count }).map((_, i) => {
          const segStart = i / count;
          const segEnd = (i + 1) / count;
          const fill = Math.min(
            1,
            Math.max(0, (progress - segStart) / (segEnd - segStart))
          );
          return (
            <div
              key={i}
              style={{
                flex: 1,
                height: 3,
                background: "rgba(255,255,255,0.25)",
                borderRadius: 999,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${fill * 100}%`,
                  height: "100%",
                  background: "rgba(255,255,255,0.95)",
                  transition: "width 50ms linear",
                }}
              />
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
