
import React, { useEffect, useRef, useState } from "react";
import "./LetterPage.css";

import letterVideo from "../assets/videos/letter-video.mp4";
import romanticGuitar from "../assets/music/romantic-guitar.mp3";

import FinalBirthday from "./FinalBirthday";

function LetterPage() {
  const [showFinal, setShowFinal] = useState(false);
  const guitarRef = useRef(null);

  useEffect(() => {
    // Stop common background music
    const welcomeMusic = document.getElementById(
      "website-background-music"
    );

    if (welcomeMusic) {
      welcomeMusic.pause();
      welcomeMusic.currentTime = 0;
    }

    // Play romantic guitar music
    const audio = guitarRef.current;

    if (audio) {
      audio.volume = 0.7;

      audio.play().catch((error) => {
        console.log("Romantic guitar playback error:", error);
      });
    }

    return () => {
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
    };
  }, []);

  if (showFinal) {
    return <FinalBirthday />;
  }

  return (
    <main className="letter-page">
      <audio
        ref={guitarRef}
        src={romanticGuitar}
        loop
        preload="auto"
      />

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

          <h1>What I Think About You</h1>

          <div className="letter-divider">
            <span>♡</span>
          </div>

          <div className="letter-scroll-area">
            <div className="letter-message">
              <p className="letter-greeting">Hello Dear,</p>

             <p>
    It's been almost 6 months since we got to know each other.
    Ya 6 months madhe, having you in my life has brought some
    beautiful changes.
  </p>

  <p>
    Starting madhe aapla bolna suru jhala, ani nakalat tu mala
    avadayla lagli hotis. Slowly, tu majhyasathi ek special
    person bant geli.{" "}
    <strong>
      I realised that I don't see you as just a friend anymore.
      I genuinely like you, and my feelings for you are slowly
      getting stronger.
    </strong>
  </p>

  <p>
    Mala he sagla tula face to face confess karaycha hota,
    pan unfortunately last time bad luck mule aapli bhet hou
    shakli nahi. Ani tujhya busy schedule mule aapla call var
    pan connect hou shakla nahi. Mhanun finally, 
    I decided to express my feelings through this little website,
    hoping I could share what's in my heart with you.
  </p>
              <p>
                And one last thing...
              </p>

              <p>
                Whenever you feel like talking to me, or
                whenever I can be of any help to you,
                you can call me anytime. Even in the middle
                of the night. I'll always try my best to be
                there for you.
              </p>

              <p className="letter-ending">
                Take care, and keep smiling. ♡
              </p>
            </div>
          </div>

          <div className="letter-bottom">
            <span>Written with warmth</span>
            <span className="letter-heart">♡</span>
          </div>

          <button
            type="button"
            className="letter-next-button"
            onClick={() => setShowFinal(true)}
          >
            COME NEXT ✨ →
          </button>

        </div>
      </div>
    </main>
  );
}

export default LetterPage;
