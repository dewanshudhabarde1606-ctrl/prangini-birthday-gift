
import React, { useEffect, useRef } from "react";
import "./ProposalPage.css";
import proposerImage from "../assets/images/proposer.png";
import romanticGuitar from "../assets/music/romantic-guitar.mp3";

function ProposalPage() {
  const romanticAudioRef = useRef(null);

  useEffect(() => {
    // Stop welcome background music
    const welcomeMusic = document.getElementById(
      "website-background-music"
    );

    if (welcomeMusic) {
      welcomeMusic.pause();
      welcomeMusic.currentTime = 0;
    }

    // Play romantic guitar music
    const audio = romanticAudioRef.current;

    if (audio) {
      audio.volume = 0.7;
      audio.play().catch((error) => {
        console.log("Romantic music playback error:", error);
      });
    }

    return () => {
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
    };
  }, []);

  return (
    <main className="proposal-page">
      <audio
        ref={romanticAudioRef}
        src={romanticGuitar}
        loop
        preload="auto"
      />

      <img
        src={proposerImage}
        alt="A romantic proposal under the moonlight"
        className="proposal-background"
      />

      <div className="proposal-overlay"></div>
    </main>
  );
}

export default ProposalPage;
