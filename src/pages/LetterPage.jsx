import React, { useState } from "react";
import "./LetterPage.css";

import letterVideo from "../assets/videos/letter-video.mp4";
import FinalBirthday from "./FinalBirthday";

function LetterPage() {
  const [showFinal, setShowFinal] = useState(false);

  if (showFinal) {
    return <FinalBirthday />;
  }

  return (
    <main className="letter-page">
      <video
        className="letter-background-video"
        src={letterVideo}
        autoPlay
        muted
        loop
        playsInline
      />

      <div className="letter-video-overlay"></div>

      <div className="letter-scene-content">
        <div className="letter-paper">

          <div className="letter-paper-decoration">✧</div>

          <p className="letter-eyebrow">
            A LITTLE SOMETHING FROM MY HEART
          </p>

          <h1>A Letter For You</h1>

          <div className="letter-divider">
            <span>♡</span>
          </div>

          {/* BLANK SPACE: Write your personal feelings here later */}
          <div className="letter-writing-space"></div>

          <div className="letter-bottom">
            <span>Written with warmth</span>
            <span className="letter-heart">♡</span>
          </div>

          <button
            type="button"
            className="letter-next-button"
            onClick={() => setShowFinal(true)}
          >
            ONE LAST THING ✨ →
          </button>

        </div>
      </div>
    </main>
  );
}

export default LetterPage;