
import React, { useEffect, useRef, useState } from "react";
import "./FinalBirthday.css";

import lastPageImage from "../assets/images/lastpage.png";
import loveMusic from "../assets/music/love-music.mp3";

import ProposalPage from "./ProposalPage";

function FinalBirthday() {
  const [showProposal, setShowProposal] = useState(false);
  const musicRef = useRef(null);

  useEffect(() => {
    const audio = musicRef.current;

    if (audio) {
      audio.volume = 0.7;

      const playMusic = async () => {
        try {
          await audio.play();
          console.log("Love music playing");
        } catch (error) {
          console.log("Love music could not autoplay:", error);
        }
      };

      playMusic();
    }
  }, []);

  return (
    <>
      <audio
        ref={musicRef}
        src={loveMusic}
        loop
        preload="auto"
      />

      {showProposal ? (
        <ProposalPage />
      ) : (
        <main className="final-birthday-page">
          <img
            src={lastPageImage}
            alt=""
            className="final-background-image"
          />

          <div className="final-background-overlay"></div>

          <section className="final-center-content">
            <h1 className="final-golden-text">
              Once Again,
              <br />
              Happy Birthday!
            </h1>

            <div className="final-golden-decoration">
              ✧ ♡ ✧
            </div>

            <p className="final-birthday-wish">
              May your smile shine brighter every day, and may
              life bring you endless happiness! ❤️✨🌹
            </p>

            <button
              type="button"
              className="final-proposal-button"
              onClick={() => setShowProposal(true)}
            >
              ONE LAST THING ❤️
              <span> →</span>
            </button>
          </section>
        </main>
      )}
    </>
  );
}

export default FinalBirthday;
