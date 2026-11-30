
import { useEffect, useRef, useState } from "react";

import Welcome from "./pages/Welcome";
import BirthdayJourney from "./pages/BirthdayJourney";

import websiteMusic from "./assets/music/website-music.mp3";

function App() {
  const [started, setStarted] = useState(false);
  const [soundOn, setSoundOn] = useState(true);

  const musicRef = useRef(null);

  useEffect(() => {
    const applySound = () => {
      document.querySelectorAll("audio").forEach((audio) => {
        audio.muted = !soundOn;
      });
    };

    applySound();

    const observer = new MutationObserver(applySound);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => observer.disconnect();
  }, [soundOn]);

  const handleStart = async () => {
    setStarted(true);

    try {
      if (musicRef.current) {
        musicRef.current.volume = 0.5;
        await musicRef.current.play();
      }
    } catch (error) {
      console.log("Music playback error:", error);
    }
  };

  return (
    <>
      <audio
        id="website-background-music"
        ref={musicRef}
        src={websiteMusic}
        loop
        preload="auto"
      />

      {started ? (
        <BirthdayJourney />
      ) : (
        <Welcome onYes={handleStart} />
      )}

      <div className="global-sound-control">
        <button
          type="button"
          className="music-toggle-button"
          onClick={() => setSoundOn((previous) => !previous)}
        >
          {soundOn ? "♫ SOUND ON" : "♫ SOUND OFF"}
        </button>
      </div>
    </>
  );
}

export default App;
