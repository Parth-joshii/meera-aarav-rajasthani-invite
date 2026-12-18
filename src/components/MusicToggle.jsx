import { useEffect, useRef, useState } from "react";

const AUDIO_SRC = "/audio/piya-ghar-aavenge.mp3";
const START_TIME = 8;

export function MusicToggle() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.6;

    const handleLoadedMetadata = () => {
      if (audio.currentTime < START_TIME) {
        audio.currentTime = START_TIME;
      }
    };
    const handleEnded = () => {
      audio.currentTime = START_TIME;
      audio.play().catch(() => setPlaying(false));
    };
    const handlePlay = () => setPlaying(true);
    const handlePause = () => setPlaying(false);
    const handleError = () => setPlaying(false);

    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("error", handleError);

    return () => {
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("error", handleError);
    };
  }, []);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      return;
    }

    try {
      if (audio.currentTime < START_TIME) {
        audio.currentTime = START_TIME;
      }
      await audio.play();
    } catch {
      setPlaying(false);
    }
  };

  return (
    <>
      <audio ref={audioRef} src={AUDIO_SRC} preload="metadata" />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause Piya Ghar Aavenge" : "Play Piya Ghar Aavenge"}
        title={playing ? "Pause Piya Ghar Aavenge" : "Play Piya Ghar Aavenge"}
        className="fixed top-4 right-20 z-50 flex size-12 items-center justify-center rounded-full border-2 border-marigold bg-maroon text-marigold shadow-lg transition-transform hover:scale-105"
      >
        <svg
          viewBox="0 0 24 24"
          className="size-6"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" fill="currentColor" />
          <circle cx="18" cy="16" r="3" fill="currentColor" />
          {playing ? null : <path d="M3 3l18 18" />}
        </svg>
      </button>
    </>
  );
}
