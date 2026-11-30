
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
                First of all, don't think too much about this.
                I just wanted to share something that I have
                kept in my heart for quite some time.
              </p>

              <p>
                You are not just a friend to me. I feel something
                more than that for you, something I could never
                really put into words. Maybe I never found the
                right moment, or maybe I never had the courage
                to share my feelings with you. But one thing I
                want you to know is that you are truly special
                to me.
              </p>

              <p>
                I have always tried my best to give importance
                to your work, your priorities and everything
                that matters to you. I always wanted to make
                sure that you never had to face any difficulty
                because of me. But I know I am not perfect.
                Sometimes things went wrong, and there were
                moments that made me feel bad too.
              </p>

              <p>
                Honestly, I really enjoy talking to you.
                I love listening to you, sharing little things
                and even having conversations without any
                particular reason. Sometimes, just talking
                to you makes my day better.
              </p>

              <p>
                But I also realised that I should not disturb
                you just because I feel like talking. That's
                why, before every call or message, I used to
                think so much.
              </p>

              <p>
                There were so many days when I wanted to call
                you. I would type your number, get everything
                ready, but somehow my finger would stop right
                before pressing the call button. I kept
                wondering, "What if I disturb her? What if
                she is busy? What if she gets bored?"
              </p>

              <p>
                Sometimes I even thought that maybe we don't
                have enough topics to talk about. And trust me,
                I am not a boring person! I can talk about so
                many things, but somehow I become a little
                nervous when it comes to talking to you.
              </p>

              <p>
                I actually have so much more to write, but
                for now, I just wanted to share this much.
                Maybe you don't enjoy reading very long
                messages, so I won't make this any longer.
              </p>

              <p>
                But there is one thing I really want you to
                remember: you are special to me. That's why
                I put my time and effort into making all this
                for you. Otherwise, I have a busy life too.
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
