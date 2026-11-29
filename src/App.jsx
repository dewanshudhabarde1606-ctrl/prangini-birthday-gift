import { useRef, useState } from "react";

import Welcome from "./pages/Welcome";
import BirthdayJourney from "./pages/BirthdayJourney";

import websiteMusic from "./assets/music/website-music.mp3";

function App() {
  const [started, setStarted] = useState(false);
  const [musicOn, setMusicOn] = useState(true);
  const musicRef = useRef(null);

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

  const toggleMusic = async () => {
    if (!musicRef.current) return;

    if (musicOn) {
      musicRef.current.pause();
      setMusicOn(false);
    } else {
      try {
        await musicRef.current.play();
        setMusicOn(true);
      } catch (error) {
        console.log("Music playback error:", error);
      }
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

      <button
        type="button"
        className="music-toggle-button"
        onClick={toggleMusic}
        aria-label={musicOn ? "Turn music off" : "Turn music on"}
      >
        {musicOn ? "♫ SOUND ON" : "♫ SOUND OFF"}
      </button>
    </>
  );
}

export default App;