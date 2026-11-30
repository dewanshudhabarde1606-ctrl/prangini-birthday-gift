import "./CricketIntro.css";

function CricketIntro({ onPlay }) {
  return (
    <main className="cricket-intro">
      <div className="stadium-lights">
        <div className="stadium-light light-left" />
        <div className="stadium-light light-right" />
      </div>

      <div className="stadium-crowd">
        <span>✦</span>
        <span>✧</span>
        <span>✦</span>
        <span>✧</span>
        <span>✦</span>
        <span>✧</span>
      </div>

      <div className="cricket-scoreboard">
        <span>THE BIG MATCH</span>
        <strong>01 <i>—</i> 04</strong>
        <small>YOUR SPECIAL CHALLENGE</small>
      </div>

      <div className="cricket-pitch">
        <div className="pitch-line pitch-line-one" />
        <div className="pitch-line pitch-line-two" />
        <div className="cricket-stumps">
          <i />
          <i />
          <i />
        </div>
      </div>

      <div className="cricket-ball">
        <div />
      </div>

      <div className="cricket-bat">
        <div className="bat-blade" />
        <div className="bat-handle" />
      </div>

      <div className="cricket-intro-content">
        <span className="cricket-eyebrow">
          A LITTLE CHALLENGE FOR YOU
        </span>

        <h1>
          MISS,
          <span> CRICKETER!</span>
          <b>🏏</b>
        </h1>

        <div className="cricket-divider">
          <i />
          <span>✦</span>
          <i />
        </div>

        <p className="cricket-first-line">
          I've heard you're a good cricketer...
        </p>

        <p className="cricket-second-line">
          But let's see how good you actually are! 😉
        </p>

        <h2>Ready to show your skills?</h2>

        <button className="cricket-play-button" onClick={onPlay}>
          LET'S PLAY! <span>→</span>
        </button>

        <small className="cricket-footer">
          NO PRESSURE... JUST A LITTLE FRIENDLY COMPETITION ♡
        </small>
      </div>
    </main>
  );
}

export default CricketIntro;