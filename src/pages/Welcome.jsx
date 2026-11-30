import { useState } from "react";
import "./../styles/Welcome.css";
import welcomeVideo from "../assets/videos/welcome-bg.mp4";

function Welcome({ onYes }) {
  const [noClicked, setNoClicked] = useState(false);
  const [yesClicked, setYesClicked] = useState(false);

  const handleYes = () => {
    if (yesClicked) return;

    setYesClicked(true);
    onYes();
  };

  return (
    <main className="welcome-page">
      <video
        className="welcome-background-video"
        src={welcomeVideo}
        autoPlay
        muted
        loop
        playsInline
      />

      <div className="welcome-overlay" />

      <section className="welcome-content">
        <p className="welcome-small-text">
          A SECRET AWAITS YOU ✨
        </p>

        <h1>Hey, Prangini!</h1>

        <p className="welcome-description">
          I've been waiting to show you something...
        </p>

        <h2>Curious to find out?</h2>

        <div className="welcome-buttons">
          <button
            className="welcome-yes-button"
            onClick={handleYes}
            disabled={yesClicked}
          >
            I'M READY ♡
          </button>

          <button
            className="welcome-no-button"
            onClick={() => setNoClicked(true)}
          >
            NO
          </button>
        </div>

        {noClicked && (
          <div className="welcome-no-message">
            <p>Aww, don't say no just yet! 🥺</p>
            <span>A little surprise is waiting for you ♡</span>
          </div>
        )}
      </section>
    </main>
  );
}

export default Welcome;