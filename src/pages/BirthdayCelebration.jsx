
import React, { useRef, useState, useEffect } from "react";
import "./BirthdayCelebration.css";

import birthdayVideo from "../assets/videos/birthday-theme.mp4";
import birthdayMusic from "../assets/music/birthday-music.mp3";
import LetterPage from "./LetterPage";

function BirthdayCelebration() {
  const [scene, setScene] = useState("welcome");
  const [blown, setBlown] = useState(false);
  const [showCutButton, setShowCutButton] = useState(false);
  const [musicError, setMusicError] = useState(false);
  const [showLetter, setShowLetter] = useState(false);

  const musicRef = useRef(null);
  const blowTimerRef = useRef(null);

  // Cleanup timer when component unmounts
  useEffect(() => {
    return () => {
      if (blowTimerRef.current) {
        window.clearTimeout(blowTimerRef.current);
      }
    };
  }, []);

  const startBirthday = () => {
    setScene("cake");
  };

  // Start birthday music immediately after blowing candles
  const blowCandles = async () => {
    if (blown) return;

    // Stop website background music
    const welcomeMusic = document.getElementById(
      "website-background-music"
    );

    if (welcomeMusic) {
      welcomeMusic.pause();
      welcomeMusic.currentTime = 0;
    }

    setBlown(true);

    // Play birthday music
    try {
      if (musicRef.current) {
        musicRef.current.currentTime = 0;
        await musicRef.current.play();
        setMusicError(false);
      }
    } catch (error) {
      console.error("Birthday music could not play:", error);
      setMusicError(true);
    }

    // Show cake cutting button after animation
    blowTimerRef.current = window.setTimeout(() => {
      setShowCutButton(true);
    }, 1600);
  };

  // Cake cutting: music continues without restarting
  const cutCake = () => {
    if (!showCutButton) return;

    setScene("celebration");
  };

  // Retry birthday music if browser blocks playback
  const playBirthdayMusic = async () => {
    try {
      if (musicRef.current) {
        musicRef.current.currentTime = 0;
        await musicRef.current.play();
        setMusicError(false);
      }
    } catch (error) {
      console.error("Birthday music could not play:", error);
      setMusicError(true);
    }
  };

  // Stop birthday music only when opening the next surprise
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

      {/* Birthday Music */}
      <audio
        ref={musicRef}
        src={birthdayMusic}
        preload="auto"
      />

      {/* Background Video */}
      <video
        className="birthday-background-video"
        src={birthdayVideo}
        autoPlay
        muted
        loop
        playsInline
      />

      <div className="birthday-video-overlay" />

      {/* WELCOME SCENE */}
      {scene === "welcome" && (
        <section className="birthday-content birthday-welcome">

          <div className="birthday-stars">
            ✦　✧　♡　✧　✦
          </div>

          <p className="birthday-eyebrow">
            1ST DECEMBER • A DAY MADE JUST FOR YOU
          </p>

          <h1>
            IT'S YOUR
            <br />
            <span>BIRTHDAY TIME!</span>
          </h1>

          <p className="birthday-subtitle december-message">
            They say December is the month of magic…
            <br />
            I guess it begins with your birthday. ♡
          </p>

          <div className="birthday-balloons">
            <span>🎈</span>
            <span>🎈</span>
            <span>🎈</span>
          </div>

          <button
            type="button"
            className="birthday-main-button"
            onClick={startBirthday}
          >
            LET'S CELEBRATE! ✨
          </button>

        </section>
      )}

      {/* CAKE SCENE */}
      {scene === "cake" && (
        <section className="birthday-content cake-scene">

          <p className="birthday-eyebrow">
            {blown
              ? "A WISH MADE WITH YOUR HEART ♡"
              : "A LITTLE WISH FOR YOU"}
          </p>

          <h1 className={`cake-heading ${blown ? "candle-out-heading" : ""}`}>
            {blown ? "WISHES DO COME TRUE!" : "MAKE A WISH!"}
          </h1>

          <p className="birthday-subtitle cake-description">
            {blown
              ? "May all the beautiful things you wish for find their way to you."
              : "Close your eyes, make a wish and let your heart speak."}
          </p>

          {/* CAKE */}
          <div className={`birthday-cake ${blown ? "candles-out" : ""}`}>

            <div className="cake-candles">

              <div className="candle candle-one">
                <span className="flame" />
                <span className="candle-smoke" />
              </div>

              <div className="candle candle-two">
                <span className="flame" />
                <span className="candle-smoke" />
              </div>

              <div className="candle candle-three">
                <span className="flame" />
                <span className="candle-smoke" />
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

          {/* CANDLE BUTTON */}
          {!blown ? (
            <div className="cake-action-area">

              <button
                type="button"
                className="birthday-main-button blow-button"
                onClick={blowCandles}
              >
                BLOW THE CANDLES 🕯️
              </button>

              <p className="cake-hint">
                Make your wish... this moment is yours. ♡
              </p>

            </div>
          ) : (
            <div className="cake-action-area cake-cut-prompt">

              {!showCutButton ? (
                <p className="cake-hint">
                  ✨ Your wish is in the universe...
                </p>
              ) : (
                <>
                  <p className="cake-hint">
                    Now it's time for the sweetest part! ♡
                  </p>

                  <button
                    type="button"
                    className="birthday-main-button cut-cake-button"
                    onClick={cutCake}
                  >
                    CUT THE CAKE! 🎂
                  </button>
                </>
              )}

            </div>
          )}

        </section>
      )}

      {/* FINAL CELEBRATION */}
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
            <span>BIRTHDAY! PRANGINI</span>
          </h1>

          <p className="birthday-subtitle">
            May your day be filled with happiness,
            laughter and beautiful moments.
          </p>

          <div className="final-birthday-cake">
            🎂
          </div>

          {musicError && (
            <button
              type="button"
              className="birthday-main-button"
              onClick={playBirthdayMusic}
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
