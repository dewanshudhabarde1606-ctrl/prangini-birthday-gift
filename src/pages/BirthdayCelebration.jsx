
import React, { useRef, useState, useEffect } from "react";
import "./BirthdayCelebration.css";

import birthdayVideo from "../assets/videos/birthday-theme.mp4";
import cakeCutVideo from "../assets/videos/cake-cut.mp4";
import birthdayMusic from "../assets/music/happy-birthday.mp3";
import LetterPage from "./LetterPage";

function BirthdayCelebration() {
  const [scene, setScene] = useState("welcome");
  const [blown, setBlown] = useState(false);
  const [musicError, setMusicError] = useState(false);
  const [showLetter, setShowLetter] = useState(false);

  const musicRef = useRef(null);

  // Stop Welcome background music when this page opens
  useEffect(() => {
    const welcomeMusic = document.getElementById(
      "website-background-music"
    );

    if (welcomeMusic) {
      welcomeMusic.pause();
      welcomeMusic.currentTime = 0;
    }
  }, []);

  const startBirthday = () => {
    setScene("cake");
  };

  const blowCandles = async () => {
    if (blown) return;

    setBlown(true);
    setScene("celebration");

    if (musicRef.current) {
      try {
        musicRef.current.currentTime = 0;
        await musicRef.current.play();
        setMusicError(false);
      } catch (error) {
        console.error("Birthday music could not play:", error);
        setMusicError(true);
      }
    }
  };

  // Stop birthday music when leaving this page
  const openLetterPage = () => {
    if (musicRef.current) {
      musicRef.current.pause();
      musicRef.current.currentTime = 0;
    }

    setShowLetter(true);
  };

  if (showLetter) {
    return <LetterPage />;
  }

  return (
    <main className={`birthday-page birthday-${scene}`}>
      <audio
        ref={musicRef}
        src={birthdayMusic}
        preload="auto"
      />

      <video
        key={scene === "celebration" ? "cake-cut" : "birthday-theme"}
        className="birthday-background-video"
        src={scene === "celebration" ? cakeCutVideo : birthdayVideo}
        autoPlay
        muted
        loop
        playsInline
      />

      <div className="birthday-video-overlay" />

      {scene === "welcome" && (
        <section className="birthday-content birthday-welcome">
          <div className="birthday-stars">✦　✧　♡　✧　✦</div>

          <p className="birthday-eyebrow">
            A DAY MADE JUST FOR YOU
          </p>

          <h1>
            IT'S YOUR
            <br />
            <span>BIRTHDAY TIME!</span>
          </h1>

          <p className="birthday-subtitle">
            A special day for a truly special person.
          </p>

          <div className="birthday-balloons">
            <span>🎈</span>
            <span>🎈</span>
            <span>🎈</span>
          </div>

          <button
            className="birthday-main-button"
            onClick={startBirthday}
          >
            LET'S CELEBRATE! ✨
          </button>
        </section>
      )}

      {scene === "cake" && (
        <section className="birthday-content cake-scene">
          <p className="birthday-eyebrow">
            A LITTLE WISH FOR YOU
          </p>

          <h1 className="cake-heading">
            MAKE A WISH!
          </h1>

          <p className="birthday-subtitle">
            Close your eyes, make a wish and let your heart speak.
          </p>

          <div className={`birthday-cake ${blown ? "candles-out" : ""}`}>
            <div className="cake-candles">
              <div className="candle">
                <span className="flame" />
              </div>
              <div className="candle">
                <span className="flame" />
              </div>
              <div className="candle">
                <span className="flame" />
              </div>
            </div>

            <div className="cake-top">
              <span className="cake-decoration">✿</span>
              <span className="cake-decoration">♡</span>
              <span className="cake-decoration">✿</span>
            </div>

            <div className="cake-layer cake-layer-top" />
            <div className="cake-layer cake-layer-middle" />
            <div className="cake-layer cake-layer-bottom" />
            <div className="cake-plate" />
          </div>

          <button
            className="birthday-main-button blow-button"
            onClick={blowCandles}
          >
            BLOW THE CANDLES 🕯️
          </button>

          <p className="cake-hint">
            Make your wish... this moment is yours. ♡
          </p>
        </section>
      )}

      {scene === "celebration" && (
        <section className="birthday-content birthday-finale">
          <div className="celebration-confetti">
            ✦　✧　🎉　✧　✦
          </div>

          <p className="birthday-eyebrow">
            TODAY IS ALL ABOUT YOU
          </p>

          <h1>
            HAPPY
            <br />
            <span>BIRTHDAY!</span>
          </h1>

          <p className="birthday-subtitle">
            May your day be filled with happiness,
            laughter and beautiful moments.
          </p>

          <div className="final-birthday-cake">🎂</div>

          {musicError && (
            <p className="birthday-audio-error">
              Tap below to play your birthday music.
            </p>
          )}

          {musicError && (
            <button
              className="birthday-main-button"
              onClick={async () => {
                try {
                  await musicRef.current?.play();
                  setMusicError(false);
                } catch (error) {
                  console.error("Birthday music could not play:", error);
                }
              }}
            >
              PLAY BIRTHDAY MUSIC ♫
            </button>
          )}

          <p className="birthday-love-note">
            Keep smiling. You deserve all the happiness in the world. ♡
          </p>

          <button
            type="button"
            className="birthday-main-button birthday-next-button"
            onClick={openLetterPage}
          >
            NEXT SURPRISE 💌 →
          </button>
        </section>
      )}
    </main>
  );
}

export default BirthdayCelebration;
