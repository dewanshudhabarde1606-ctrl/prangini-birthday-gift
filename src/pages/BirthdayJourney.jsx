
import { useEffect, useRef, useState } from "react";
import "./BirthdayJourney.css";

import gateVideo from "../assets/videos/birthday-gate.mp4";
import trainInteriorVideo from "../assets/videos/intrain.mp4";

import announcementAudio from "../assets/audio/announcement-platform.mp3";
import whistleAudio from "../assets/audio/train-whistle.mp3";

function BirthdayJourney() {
  const gateVideoRef = useRef(null);
  const interiorVideoRef = useRef(null);

  const announcementRef = useRef(null);
  const whistleRef = useRef(null);

  const [showTitle, setShowTitle] = useState(false);
  const [showEnter, setShowEnter] = useState(false);
  const [scene, setScene] = useState("platform");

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

    const titleTimer = setTimeout(() => {
      setShowTitle(true);
    }, 6800);

    const enterTimer = setTimeout(() => {
      setShowEnter(true);
    }, 8000);

    return () => {
      clearTimeout(titleTimer);
      clearTimeout(enterTimer);
    };
  }, []);

  useEffect(() => {
    if (scene !== "journey") return;

    const video = interiorVideoRef.current;

    if (video) {
      video.currentTime = 0;
      video.play().catch(() => {});
    }
  }, [scene]);

  const enterTrain = () => {
    setScene("journey");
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
          </div>
        </section>
      )}
    </main>
  );
}

export default BirthdayJourney;
