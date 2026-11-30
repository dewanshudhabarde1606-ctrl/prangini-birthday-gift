
import { useEffect, useRef, useState } from "react";
import "./BirthdayJourney.css";

import gateVideo from "../assets/videos/birthday-gate.mp4";
import trainInteriorVideo from "../assets/videos/intrain.mp4";

import CricketIntro from "./CricketIntro";
import CricketGame from "./CricketGame";

import announcementAudio from "../assets/audio/announcement-platform.mp3";
import whistleAudio from "../assets/audio/train-whistle.mp3";

import balloonSound13 from "../assets/audio/balloon burst 1,3.mp3";
import balloonSound24 from "../assets/audio/baloon burst 2,4.mp3";

const balloons = [
  { id: 1, compliment: "You are Sweet!", emoji: "🍭", color: "pink" },
  { id: 2, compliment: "You are Beautiful!", emoji: "🌷", color: "purple" },
  { id: 3, compliment: "You are Kind!", emoji: "💗", color: "peach" },
  { id: 4, compliment: "You are Precious!", emoji: "✨", color: "blue" },
];

const decorations = [
  "♡", "✦", "○", "♡", "✧", "☆", "♡", "○",
  "✦", "♡", "☆", "✧", "○", "♡", "✦", "☆",
];

const showerPieces = Array.from({ length: 65 }, (_, index) => ({
  id: index,
  left: (index * 37) % 100,
  delay: (index % 18) * 0.11,
  duration: 3 + (index % 6) * 0.4,
  symbol: ["🌸", "🌹", "🌼", "💗", "✨", "🌷", "💕"][index % 7],
}));

function BirthdayJourney() {
  const gateVideoRef = useRef(null);
  const interiorVideoRef = useRef(null);
  const announcementRef = useRef(null);
  const whistleRef = useRef(null);
  const audioContextRef = useRef(null);

  const balloonSound13Ref = useRef(null);
  const balloonSound24Ref = useRef(null);

  const specialPopupTimerRef = useRef(null);

  const [showTitle, setShowTitle] = useState(false);
  const [showEnter, setShowEnter] = useState(false);
  const [scene, setScene] = useState("platform");
  const [popped, setPopped] = useState([]);
  const [burst, setBurst] = useState(null);
  const [showSpecialPopup, setShowSpecialPopup] = useState(false);

  useEffect(() => {
    const video = gateVideoRef.current;

    if (video) {
      video.playbackRate = 0.8;
      video.play().catch(() => {});
    }

    const announcement = announcementRef.current;
    const whistle = whistleRef.current;

    if (announcement) {
      announcement.volume = 0.8;
      announcement.play().catch(() => {});
    }

    if (whistle) {
      whistle.volume = 0.7;
      whistle.play().catch(() => {});
    }

    const titleTimer = setTimeout(() => setShowTitle(true), 6800);
    const enterTimer = setTimeout(() => setShowEnter(true), 8000);

    return () => {
      clearTimeout(titleTimer);
      clearTimeout(enterTimer);
      clearTimeout(specialPopupTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (scene === "cake") {
      const welcomeMusic = document.getElementById(
        "website-background-music"
      );

      if (welcomeMusic) {
        welcomeMusic.pause();
        welcomeMusic.currentTime = 0;
      }
    }
  }, [scene]);

  // Create sound effects without external audio files
  const playTone = (
    frequency,
    start,
    duration,
    volume = 0.12,
    type = "sine"
  ) => {
    const context = audioContextRef.current;
    if (!context) return;

    const oscillator = context.createOscillator();
    const gain = context.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(
      frequency,
      context.currentTime + start
    );

    gain.gain.setValueAtTime(
      0.001,
      context.currentTime + start
    );

    gain.gain.exponentialRampToValueAtTime(
      volume,
      context.currentTime + start + 0.02
    );

    gain.gain.exponentialRampToValueAtTime(
      0.001,
      context.currentTime + start + duration
    );

    oscillator.connect(gain);
    gain.connect(context.destination);

    oscillator.start(context.currentTime + start);
    oscillator.stop(context.currentTime + start + duration + 0.05);
  };

  const initializeAudio = () => {
    if (!audioContextRef.current) {
      const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

      if (AudioContextClass) {
        audioContextRef.current = new AudioContextClass();
      }
    }

    if (audioContextRef.current?.state === "suspended") {
      audioContextRef.current.resume();
    }
  };

  // Play the correct balloon MP3 immediately
  const playBalloonSound = (id) => {
    const audio =
      id === 1 || id === 3
        ? balloonSound13Ref.current
        : balloonSound24Ref.current;

    if (!audio) return;

    audio.pause();
    audio.currentTime = 0;
    audio.volume = 1;

    audio.play().catch((error) => {
      console.error("Balloon sound playback error:", error);
    });
  };

  const playCelebrationSound = () => {
    initializeAudio();

    const melody = [
      [523.25, 0],
      [659.25, 0.16],
      [783.99, 0.32],
      [1046.5, 0.52],
      [783.99, 0.78],
      [1046.5, 1.02],
      [1318.5, 1.28],
    ];

    melody.forEach(([frequency, start]) => {
      playTone(frequency, start, 0.45, 0.09, "sine");
    });

    playTone(523.25, 0.55, 1.1, 0.045, "triangle");
    playTone(659.25, 0.75, 1.1, 0.045, "triangle");
    playTone(783.99, 0.95, 1.1, 0.045, "triangle");
  };

  // ENTER THE TRAIN: Start background music after button click
  const enterTrain = async () => {
    setScene("journey");

    const backgroundMusic = document.getElementById(
      "website-background-music"
    );

    if (backgroundMusic) {
      try {
        backgroundMusic.volume = 0.5;
        await backgroundMusic.play();
      } catch (error) {
        console.error("Website music playback error:", error);
      }
    }
  };

  const exploreMore = () => {
    setPopped([]);
    setBurst(null);
    setShowSpecialPopup(false);

    clearTimeout(specialPopupTimerRef.current);

    setScene("balloons");
  };

  const popBalloon = (id) => {
    if (popped.includes(id)) return;

    // Balloon burst sound plays immediately
    playBalloonSound(id);

    const updated = [...popped, id];

    setPopped(updated);
    setBurst(id);

    setTimeout(() => setBurst(null), 650);

    // After the fourth balloon bursts, wait 2 seconds
    if (updated.length === 4) {
      setTimeout(() => {
        playCelebrationSound();
      }, 500);

      clearTimeout(specialPopupTimerRef.current);

      specialPopupTimerRef.current = setTimeout(() => {
        setShowSpecialPopup(true);
      }, 2000);
    }
  };

  return (
    <main className="birthday-journey">

      <audio
        ref={announcementRef}
        src={announcementAudio}
        preload="auto"
      />

      <audio
        ref={whistleRef}
        src={whistleAudio}
        preload="auto"
      />

      <audio
        ref={balloonSound13Ref}
        src={balloonSound13}
        preload="auto"
      />

      <audio
        ref={balloonSound24Ref}
        src={balloonSound24}
        preload="auto"
      />

      {/* PLATFORM SCENE */}
      {scene === "platform" && (
        <section className="platform-scene">

          <video
            ref={gateVideoRef}
            className="gate-video"
            src={gateVideo}
            autoPlay
            muted
            playsInline
            preload="auto"
          />

          <div className="platform-vignette" />

          <div className="platform-content">

            {showTitle && (
              <h1 className="birthday-express-title">
                BIRTHDAY EXPRESS
              </h1>
            )}

            {showEnter && (
              <button
                className="enter-train-button"
                onClick={enterTrain}
              >
                ENTER THE TRAIN <span>♡</span>
              </button>
            )}

          </div>
        </section>
      )}

      {/* TRAIN JOURNEY SCENE */}
      {scene === "journey" && (
        <section className="journey-scene">

          <div className="journey-video-wrapper">

            <video
              ref={interiorVideoRef}
              className="train-interior-video"
              src={trainInteriorVideo}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            />

            <div className="journey-video-overlay" />

          </div>

          <div className="journey-caption">
            <span>THE JOURNEY BEGINS</span>
            <p>Enjoy the view... ♡</p>

            <button
              className="explore-button"
              onClick={exploreMore}
            >
              EXPLORE MORE <span>✦</span>
            </button>
          </div>

        </section>
      )}

      {/* BALLOON SURPRISE SCENE */}
      {scene === "balloons" && (
        <section className="balloon-scene">

          <div className="balloon-glow balloon-glow-one" />
          <div className="balloon-glow balloon-glow-two" />

          <div className="floating-decorations">
            {decorations.map((symbol, index) => (
              <span
                key={index}
                style={{
                  left: `${(index * 31) % 100}%`,
                  top: `${(index * 43) % 100}%`,
                  animationDelay: `${index * 0.35}s`,
                }}
              >
                {symbol}
              </span>
            ))}
          </div>

          <div className="balloon-heading">
            <span>A LITTLE SURPRISE FOR YOU</span>
            <h1>Pop the Balloons!</h1>
            <p>
              Four little balloons, four beautiful reasons to smile. ♡
            </p>
          </div>

          <div className="balloon-progress">
            <span>{popped.length}</span> / 4 BALLOONS POPPED
          </div>

          <div className="balloon-container">

            {balloons.map((balloon, index) => (
              <div className="balloon-slot" key={balloon.id}>

                {popped.includes(balloon.id) ? (
                  <div className="balloon-compliment">
                    <span>{balloon.emoji}</span>
                    <p>{balloon.compliment}</p>
                  </div>
                ) : (
                  <button
                    className={`balloon balloon-${index + 1}`}
                    style={{ animationDelay: `${index * 0.3}s` }}
                    onClick={() => popBalloon(balloon.id)}
                    aria-label={`Pop balloon ${index + 1}`}
                  >
                    <span>POP!</span>
                    <i />
                  </button>
                )}

                {burst === balloon.id && (
                  <div className="balloon-burst">
                    {Array.from({ length: 12 }, (_, i) => (
                      <span
                        key={i}
                        style={{ "--burst-angle": `${i * 30}deg` }}
                      >
                        ✦
                      </span>
                    ))}
                  </div>
                )}

              </div>
            ))}

          </div>

          <p className="balloon-hint">
            Tap the balloons and discover your little surprises ✨
          </p>

          {/* FLOWER SHOWER AFTER ALL FOUR BALLOONS */}
          {popped.length === 4 && (
            <div className="flower-shower">
              {showerPieces.map((piece) => (
                <span
                  key={piece.id}
                  className="shower-piece"
                  style={{
                    left: `${piece.left}%`,
                    animationDelay: `${piece.delay}s`,
                    animationDuration: `${piece.duration}s`,
                  }}
                >
                  {piece.symbol}
                </span>
              ))}
            </div>
          )}

          {/* SPECIAL POPUP AFTER 2 SECONDS */}
          {showSpecialPopup && (
            <div className="special-popup">

              <div className="popup-sparkles">
                ✧ ✦ ✧
              </div>

              <div className="popup-heart">
                ♡
              </div>

              <span>A LITTLE REMINDER FOR YOU</span>

              <h2>You Are So Special!</h2>

              <p>
                Never forget how wonderful you are.
                The world is a little more beautiful with you in it. ♡
              </p>

              <button
                className="next-surprise-button"
                onClick={() => setScene("next")}
              >
                NEXT <span>→</span>
              </button>

            </div>
          )}

        </section>
      )}

      {/* CRICKET INTRO SCENE */}
      {scene === "next" && (
        <CricketIntro onPlay={() => setScene("game")} />
      )}

      {/* CRICKET GAME SCENE */}
      {scene === "game" && <CricketGame />}

    </main>
  );
}

export default BirthdayJourney;
