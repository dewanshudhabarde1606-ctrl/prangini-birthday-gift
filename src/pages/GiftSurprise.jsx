
import React, { useState } from "react";
import "./GiftSurprise.css";

import giftVideo from "../assets/videos/gift-box.mp4";
import chocolateImage from "../assets/images/dairy-milk-chocolate.png";
import BirthdayCelebration from "./BirthdayCelebration";

function GiftSurprise() {
  const [opened, setOpened] = useState(false);
  const [showBirthday, setShowBirthday] = useState(false);

  const playBoom = () => {
    try {
      const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

      if (!AudioContextClass) return;

      const audio = new AudioContextClass();
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();

      oscillator.type = "sawtooth";
      oscillator.frequency.setValueAtTime(110, audio.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(
        35,
        audio.currentTime + 0.55
      );

      gain.gain.setValueAtTime(0.35, audio.currentTime);
      gain.gain.exponentialRampToValueAtTime(
        0.001,
        audio.currentTime + 0.6
      );

      oscillator.connect(gain);
      gain.connect(audio.destination);

      oscillator.start();
      oscillator.stop(audio.currentTime + 0.6);

      setTimeout(() => audio.close(), 1000);
    } catch {
      // Animation continues if audio is unavailable.
    }
  };

  const openGift = () => {
    if (opened) return;

    setOpened(true);
    playBoom();
  };

  // Birthday celebration screen
  if (showBirthday) {
    return <BirthdayCelebration />;
  }

  return (
    <main className={`gift-surprise-page ${opened ? "gift-opened" : ""}`}>
      <video
        className="gift-background-video"
        src={giftVideo}
        autoPlay
        muted
        loop
        playsInline
      />

      <div className="gift-video-overlay" />

      <div className="gift-content">
        {!opened ? (
          <>
            <p className="gift-small-heading">
              HOLD ON... THERE'S MORE!
            </p>

            <h1>ONE LAST SURPRISE</h1>

            <p className="gift-intro">
              I couldn't let you leave without a little gift. ♡
            </p>

            <div className="big-gift-box">
              <div className="gift-glow" />

              <div className="gift-box-lid">
                <span className="gift-ribbon-horizontal" />
                <span className="gift-bow">🎀</span>
              </div>

              <div className="gift-box-body">
                <span className="gift-ribbon-vertical" />
                <span className="gift-box-heart">♡</span>
              </div>
            </div>

            <button
              type="button"
              className="open-gift-button"
              onClick={openGift}
            >
              OPEN YOUR SURPRISE 🎁
            </button>

            <p className="gift-hint">
              Go on... it's all yours!
            </p>
          </>
        ) : (
          <div className="gift-reveal">
            <div className="gift-burst">
              ✦　✧　✦　♡　✦　✧
            </div>

            <p className="gift-small-heading">
              A LITTLE SOMETHING FOR YOU
            </p>

            <h1>CHOCOLATE HEAVEN!</h1>

            <p className="gift-reveal-intro">
              Because a little sweetness can make any day better. ♡
            </p>

            <div className="chocolate-display">
              <div className="chocolate-piece piece-one" />
              <div className="chocolate-piece piece-two" />
              <div className="chocolate-piece piece-three" />

              <div className="chocolate-image-frame">
                <img
                  src={chocolateImage}
                  alt="Cadbury Dairy Milk chocolate"
                />
              </div>

              <div className="chocolate-piece piece-four" />
              <div className="chocolate-piece piece-five" />
            </div>

            <p className="chocolate-note">
              A whole lot of chocolates, just to make you smile! 🍫
            </p>

            <div className="rose-divider">
              ✧ ── 🌹 ── ✧
            </div>

            <div className="rose-message">
              <div className="rose-icon">🌹</div>

              <p>
                Some may offer you a whole garden in a bouquet;
                I'd rather give you one simple rose,
                with all my heart.
              </p>
            </div>

            <p className="gift-signature">
              A LITTLE GIFT, WITH A LOT OF THOUGHT ♡
            </p>

            <button
              type="button"
              className="birthday-next-button"
              onClick={() => setShowBirthday(true)}
            >
              NEXT: BIRTHDAY CELEBRATION 🎂 →
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

export default GiftSurprise;
