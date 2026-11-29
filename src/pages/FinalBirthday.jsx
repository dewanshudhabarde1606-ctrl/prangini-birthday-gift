import React, { useState } from "react";
import "./FinalBirthday.css";

import lastPageImage from "../assets/images/lastpage.png";
import ProposalPage from "./ProposalPage";

function FinalBirthday() {
  const [showProposal, setShowProposal] = useState(false);

  if (showProposal) {
    return <ProposalPage />;
  }

  return (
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
          May your smile shine brighter every day, and may life bring you endless happiness! ❤️✨🌹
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
  );
}

export default FinalBirthday;