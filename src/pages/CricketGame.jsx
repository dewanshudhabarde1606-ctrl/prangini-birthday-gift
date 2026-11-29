
import { useEffect, useRef, useState } from "react";
import "./CricketGame.css";
import CafeMenu from "./CafeMenu";

function CricketGame() {
  const [phase, setPhase] = useState("ready");
  const [screen, setScreen] = useState("game");
  const [score, setScore] = useState(0);
  const [balls, setBalls] = useState(0);
  const [sixes, setSixes] = useState(0);
  const [message, setMessage] = useState("READY FOR THE FIRST BALL?");
  const [result, setResult] = useState("");
  const [celebrate, setCelebrate] = useState(false);
  const [swing, setSwing] = useState(false);
  const [showNext, setShowNext] = useState(false);

  const deliveryTime = useRef(0);
  const resultTimer = useRef(null);
  const celebrationTimer = useRef(null);

  useEffect(() => {
    return () => {
      clearTimeout(resultTimer.current);
      clearTimeout(celebrationTimer.current);
    };
  }, []);

  const playSixSound = () => {
    try {
      const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;

      const audio = new AudioContextClass();
      const notes = [523, 659, 784, 1047, 1319];

      notes.forEach((frequency, index) => {
        const oscillator = audio.createOscillator();
        const gain = audio.createGain();

        oscillator.type = "sine";
        oscillator.frequency.value = frequency;

        gain.gain.setValueAtTime(
          0.12,
          audio.currentTime + index * 0.12
        );

        gain.gain.exponentialRampToValueAtTime(
          0.001,
          audio.currentTime + index * 0.12 + 0.35
        );

        oscillator.connect(gain);
        gain.connect(audio.destination);

        oscillator.start(audio.currentTime + index * 0.12);
        oscillator.stop(audio.currentTime + index * 0.12 + 0.4);
      });

      setTimeout(() => audio.close(), 1800);
    } catch {
      // Gameplay continues if audio is unavailable.
    }
  };

  const bowlBall = () => {
    if (phase !== "ready") return;

    setResult("");
    setShowNext(false);
    setSwing(false);
    setCelebrate(false);
    setMessage("HERE COMES THE DELIVERY...");
    setPhase("bowling");

    deliveryTime.current = Date.now();

    resultTimer.current = setTimeout(() => {
      setPhase((current) => {
        if (current !== "bowling") return current;

        setBalls((previous) => previous + 1);
        setResult("MISS!");
        setMessage("OHH! THE BALL BEAT THE BAT!");

        setTimeout(() => {
          setPhase("ready");
          setMessage("READY FOR THE NEXT BALL?");
          setResult("");
        }, 1700);

        return "result";
      });
    }, 1250);
  };

  const hitBall = () => {
    if (phase !== "bowling") return;

    const timing = Date.now() - deliveryTime.current;

    clearTimeout(resultTimer.current);

    setSwing(true);
    setBalls((previous) => previous + 1);
    setPhase("result");

    if (timing >= 620 && timing <= 920) {
      setScore((previous) => previous + 6);
      setSixes((previous) => previous + 1);
      setResult("SIX");
      setMessage("WHAT A SHOT! OUT OF THE PARK!");
      setCelebrate(true);

      playSixSound();

      celebrationTimer.current = setTimeout(() => {
        setCelebrate(false);
        setShowNext(true);
      }, 1900);

      return;
    }

    if (
      (timing >= 430 && timing < 620) ||
      (timing > 920 && timing <= 1080)
    ) {
      setScore((previous) => previous + 4);
      setResult("FOUR");
      setMessage("BEAUTIFUL SHOT! FOUR RUNS!");
    } else {
      setResult("MISS!");
      setMessage("OOPS! TRY A LITTLE LATER!");
    }

    resultTimer.current = setTimeout(() => {
      setPhase("ready");
      setSwing(false);
      setResult("");
      setMessage("READY FOR THE NEXT BALL?");
    }, 1900);
  };

  const resetGame = () => {
    clearTimeout(resultTimer.current);
    clearTimeout(celebrationTimer.current);

    setPhase("ready");
    setScreen("game");
    setScore(0);
    setBalls(0);
    setSixes(0);
    setResult("");
    setCelebrate(false);
    setSwing(false);
    setShowNext(false);
    setMessage("READY FOR THE FIRST BALL?");
  };

  // SPECIAL TREAT MESSAGE PAGE
  if (screen === "treat") {
    return (
      <main className="treat-page">
        <div className="treat-sparkles">✦　♡　✧　♡　✦</div>

        <div className="treat-card">
          <span className="treat-kicker">MATCH HIGHLIGHT ✨</span>

          <div className="treat-trophy">🏆</div>

          <h1>WHAT A SHOT, PRANGINI!</h1>

          <p className="treat-main-message">
            That was one incredible six!
            <br />
            You just made this match unforgettable. ♡
          </p>

          <div className="treat-divider">✧ ── ♡ ── ✧</div>

          <div className="little-treat">
            <span>☕</span>

            <div>
              <h2>A LITTLE TREAT FOR YOU!</h2>

              <p>
                After such an amazing performance,
                you definitely deserve something sweet.
                So... how about a little coffee break?
              </p>
            </div>
          </div>

          <button
            className="cafe-next-button"
            onClick={() => setScreen("cafe")}
          >
            LET'S GO TO THE CAFE <span>→</span>
          </button>

          <div className="treat-footer">
            YOU EARNED THIS ONE! ♡
          </div>
        </div>
      </main>
    );
  }

  // CAFE MENU PAGE
  if (screen === "cafe") {
    return <CafeMenu />;
  }

  // CRICKET GAME PAGE
  return (
    <main className={`cricket-game ${celebrate ? "six-celebration" : ""}`}>
      <div className="stadium-lights">
        <span />
        <span />
      </div>

      <header className="game-header">
        <div className="game-brand">
          <span>🏏</span>

          <div>
            <small>A SPECIAL CRICKET CHALLENGE</small>
            <h1>THE BIG MATCH</h1>
          </div>
        </div>

        <div className="scoreboard">
          <div>
            <small>SCORE</small>

            <strong>
              {score}<small> / {balls} balls</small>
            </strong>
          </div>

          <div>
            <small>SIXES</small>
            <strong>{sixes}</strong>
          </div>
        </div>
      </header>

      <section className="game-title">
        <span>DEV vs PRANGINI</span>
        <h2>THE BOWLER vs THE BATTER</h2>
        <p>You bowl. She bats. Let the fun begin!</p>
      </section>

      <section className="cricket-ground">
        <div className="crowd-lights" />
        <div className="ground-boundary" />

        <div className="pitch">
          <div className="pitch-crease pitch-crease-left" />
          <div className="pitch-crease pitch-crease-right" />

          <div className="stumps bowler-stumps">
            <i />
            <i />
            <i />
          </div>

          {/* DEV - BOY BOWLER */}
          <div className="bowler-player">
            <div className="cricket-character boy-character">
              <div className="boy-hair" />

              <div className="character-head">
                <span className="eye eye-left" />
                <span className="eye eye-right" />
                <span className="smile" />
              </div>

              <div className="character-neck" />

              <div className="character-body boy-jersey">
                <span className="jersey-number">D</span>
              </div>

              <div className="character-arm boy-arm" />
              <div className="character-arm boy-arm-back" />
              <div className="character-leg boy-leg-left" />
              <div className="character-leg boy-leg-right" />
              <div className="character-shoe boy-shoe-left" />
              <div className="character-shoe boy-shoe-right" />
            </div>

            <small>DEV · BOWLER</small>
          </div>

          {/* PRANGINI - GIRL BATTER */}
          <div className="batter-player">
            <div
              className={`cricket-character girl-character ${
                swing ? "girl-swing" : ""
              }`}
            >
              <div className="girl-ponytail" />
              <div className="girl-hair" />

              <div className="character-head girl-head">
                <span className="eye eye-left" />
                <span className="eye eye-right" />
                <span className="smile" />
              </div>

              <div className="character-neck" />

              <div className="character-body girl-jersey">
                <span className="jersey-number">P</span>
              </div>

              <div className="character-arm girl-arm" />
              <div className="character-arm girl-arm-back" />
              <div className="character-leg girl-leg-left" />
              <div className="character-leg girl-leg-right" />
              <div className="character-shoe girl-shoe-left" />
              <div className="character-shoe girl-shoe-right" />

              <div className="character-bat">
                <span />
              </div>
            </div>

            <small>PRANGINI · BATTER</small>
          </div>

          {phase === "bowling" && (
            <div className="cricket-ball">
              <span />
            </div>
          )}

          {result === "SIX" && (
            <div className="shot-trail">✦ ✦ ✦</div>
          )}
        </div>

        <div className="ground-label">THE CRICKET ARENA</div>
      </section>

      <section className="game-controls">
        <div className="game-message" aria-live="polite">
          {celebrate ? (
            <span className="six-inline-message">
              UNBELIEVABLE SHOT! 🔥
            </span>
          ) : (
            message
          )}
        </div>

        <div className="action-buttons">
          <button
            className="bowl-button"
            onClick={bowlBall}
            disabled={phase !== "ready"}
          >
            <span>🎯</span> BOWL
          </button>

          <button
            className="hit-button"
            onClick={hitBall}
            disabled={phase !== "bowling"}
          >
            <span>🏏</span> HIT!
          </button>
        </div>

        <p className="game-hint">
          Press BOWL to deliver. Tap HIT when the ball reaches the batter!
        </p>

        {result && (
          <div
            className={`result-label ${
              result === "SIX" ? "result-six" : ""
            }`}
          >
            {result === "SIX"
              ? "🚀 SIX!"
              : result === "FOUR"
              ? "💥 FOUR!"
              : "😮 " + result}
          </div>
        )}

        {showNext && (
          <button
            className="six-next-button"
            onClick={() => setScreen("treat")}
          >
            NEXT SURPRISE <span>→</span>
          </button>
        )}

        <button className="reset-game-button" onClick={resetGame}>
          ↻ RESTART MATCH
        </button>
      </section>

      {celebrate && (
        <div className="six-overlay">
          <div className="six-confetti">✦　✧　✦　✧　✦</div>
          <div className="six-main-text">HIT A SIX!</div>
          <div className="six-wow-text">WOOOOOW!!! 🔥</div>
          <p>WHAT A SHOT, PRANGINI!</p>
        </div>
      )}
    </main>
  );
}

export default CricketGame;
