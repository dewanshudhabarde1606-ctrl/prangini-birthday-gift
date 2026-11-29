
import { useState } from "react";
import "../styles/welcome.css";

import welcomeVideo from "../assets/videos/welcome-bg.mp4";

function Welcome({ onYes }) {
  const [noClicked, setNoClicked] = useState(false);
  const [transitioning, setTransitioning] = useState(false);

  const handleYes = () => {
    if (transitioning) return;

    setTransitioning(true);

    // Directly open BirthdayJourney
    onYes();
  };

  return (
    <main className={`welcome-page ${transitioning ? "welcome-exit" : ""}`}>
      <video
        className="welcome-video"
        src={welcomeVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />

      <div className="welcome-overlay" />

      <section className="welcome-content">
        <p className="welcome-small">A little surprise for you</p>

        <h1>Hello Dear,</h1>

        <p className="welcome-description">
          This is a small effort for you.
          <br />
          Made with a little love and lots of feelings.
        </p>

        <h2>Want to look at your gift?</h2>

        <div className="welcome-buttons">
          <button
            className="yes-button"
            onClick={handleYes}
            disabled={transitioning}
          >
            YES, LET'S GO ♡
          </button>

          <button
            className="no-button"
            onClick={() => setNoClicked(true)}
            disabled={transitioning}
          >
            NO
          </button>
        </div>

        {noClicked && !transitioning && (
          <div className="no-message">
            <h3>No? Explore this journey! 🥺😭</h3>
            <p>Don't break my little heart!</p>
          </div>
        )}
      </section>
    </main>
  );
}

export default Welcome;
