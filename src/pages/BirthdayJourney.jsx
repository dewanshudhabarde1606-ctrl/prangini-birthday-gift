
import { useEffect, useRef, useState } from "react";
import "./BirthdayJourney.css";

import birthdayGate from "../assets/videos/birthday-gate.mp4";
import announcementAudio from "../assets/audio/announcement-platform.mp3";
import trainWhistle from "../assets/audio/train-whistle.mp3";

function BirthdayJourney() {
  const videoRef = useRef(null);
  const announcementRef = useRef(null);
  const whistleRef = useRef(null);

  const [showTitle, setShowTitle] = useState(false);
  const [showEnter, setShowEnter] = useState(false);

  useEffect(() => {
    const video = videoRef.current;

    if (video) {
      video.playbackRate = 0.8;

      video.play().catch((error) => {
        console.log("Video playback error:", error);
      });
    }

    const playAudio = (audio) => {
      if (!audio) return;

      audio.currentTime = 0;

      audio.play().catch((error) => {
        console.log("Audio playback error:", error);
      });
    };

    // Both sounds start on the second page
    playAudio(announcementRef.current);
    playAudio(whistleRef.current);

    // Show title after train doors have opened
    const titleTimer = setTimeout(() => {
      setShowTitle(true);
    }, 6800);

    // Show boarding invitation shortly afterwards
    const enterTimer = setTimeout(() => {
      setShowEnter(true);
    }, 8000);

    return () => {
      clearTimeout(titleTimer);
      clearTimeout(enterTimer);

      video?.pause();
      announcementRef.current?.pause();
      whistleRef.current?.pause();
    };
  }, []);

  return (
    <main className="birthday-gate-page">
      <video
        ref={videoRef}
        className="birthday-gate-video"
        src={birthdayGate}
        autoPlay
        muted
        playsInline
        preload="auto"
        onLoadedMetadata={() => {
          if (videoRef.current) {
            videoRef.current.playbackRate = 0.8;
          }
        }}
      />

      <div className="birthday-gate-overlay" />

      <section className="birthday-gate-content">
        {showTitle && (
          <div className="gate-title">
            <p className="gate-subtitle">
              A SPECIAL JOURNEY BEGINS
            </p>

            <h1>BIRTHDAY EXPRESS</h1>

            <div className="title-decoration">
              <span />
              ♡
              <span />
            </div>
          </div>
        )}

        {showEnter && (
          <div className="gate-enter">
            <p>The doors are open just for you...</p>

            <div className="enter-invitation">
              ENTER THE TRAIN
              <span>♡</span>
            </div>
          </div>
        )}
      </section>

      <audio
        ref={announcementRef}
        src={announcementAudio}
        preload="auto"
      />

      <audio
        ref={whistleRef}
        src={trainWhistle}
        preload="auto"
      />
    </main>
  );
}

export default BirthdayJourney;
