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

  const handleStart = () => {
    setStarted(true);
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
        <span className="sound-heading">SOUND</span>

        <button
          type="button"
          className={`sound-switch ${soundOn ? "is-on" : "is-off"}`}
          onClick={() => setSoundOn((previous) => !previous)}
          aria-label={soundOn ? "Turn sound off" : "Turn sound on"}
          aria-pressed={soundOn}
          title={soundOn ? "Sound On" : "Sound Off"}
        >
          <span className="switch-track">
            <span className="switch-knob">
              <span className="switch-icon">
                {soundOn ? "♫" : "×"}
              </span>
            </span>
          </span>
        </button>

        <span className={`sound-status ${soundOn ? "active" : ""}`}>
          {soundOn ? "ON" : "OFF"}
        </span>
      </div>
    </>
  );
}

export default App;