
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
        <p className="welcome-small-text">A LITTLE SURPRISE ♡</p>

        <h1>Hello Dear,</h1>

        <p className="welcome-description">
          This is a small effort for you
        </p>

        <h2>Want to look at your gift?</h2>

        <div className="welcome-buttons">
          <button
            className="welcome-yes-button"
            onClick={handleYes}
            disabled={yesClicked}
          >
            YES ♡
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
            <p>No? Explore this journey! 🥺😭</p>
            <span>Don't break my little heart!</span>
          </div>
        )}
      </section>
    </main>
  );
}

export default Welcome;
