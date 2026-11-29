
import React, { useState } from "react";
import "./CafeMenu.css";
import GiftSurprise from "./GiftSurprise";

const coffees = [
  {
    id: 1,
    name: "Hazelnut Iced Coffee",
    subtitle: "Smooth, nutty & refreshing",
    emoji: "🧋",
  },
  {
    id: 2,
    name: "Caramel Iced Latte",
    subtitle: "Sweet with caramel magic",
    emoji: "🥤",
  },
  {
    id: 3,
    name: "Classic Cold Coffee",
    subtitle: "A timeless favourite",
    emoji: "☕",
  },
  {
    id: 4,
    name: "Chocolate Mocha",
    subtitle: "For your chocolate cravings",
    emoji: "🍫",
  },
];

function CafeMenu() {
  const [selectedCoffee, setSelectedCoffee] = useState(null);
  const [showGift, setShowGift] = useState(false);

  if (showGift) {
    return <GiftSurprise />;
  }

  return (
    <main className="cafe-menu-page">
      <div className="cafe-menu-card">

        <div className="cafe-top-icon">☕</div>

        <p className="cafe-eyebrow">
          A LITTLE SURPRISE FOR YOU
        </p>

        <h1>THE LITTLE CAFE</h1>

        <p className="cafe-intro">
          I think you love coffee...
          <br />
          So I saved a little treat for you! ♡
        </p>

        <div className="cafe-divider">
          <span>✦</span>
        </div>

        <h2>Choose Your Coffee</h2>

        <p className="cafe-instruction">
          Pick your favourite. Your coffee moment starts here!
        </p>

        <div className="coffee-options">
          {coffees.map((coffee) => (
            <button
              type="button"
              key={coffee.id}
              className={`coffee-option ${
                selectedCoffee?.id === coffee.id ? "selected" : ""
              }`}
              onClick={() => setSelectedCoffee(coffee)}
            >
              <span className="coffee-emoji">
                {coffee.emoji}
              </span>

              <span className="coffee-details">
                <strong>{coffee.name}</strong>
                <small>{coffee.subtitle}</small>
              </span>

              <span className="coffee-check">
                {selectedCoffee?.id === coffee.id ? "♥" : "♡"}
              </span>
            </button>
          ))}
        </div>

        {selectedCoffee && (
          <div className="coffee-confirmation">

            <div className="confirmation-heart">♡</div>

            <h3>Good choice!</h3>

            <p>
              {selectedCoffee.name} it is!
              <br />
              I hope this makes you smile. ♡
            </p>

            <p className="coffee-date-message">
              If I ever get the chance, coffee's on me. 😉
            </p>

            <button
              type="button"
              className="coffee-gift-button"
              onClick={() => setShowGift(true)}
            >
              WAIT... ONE MORE SURPRISE!
              <span>🎁 →</span>
            </button>

            <p className="gift-button-hint">
              There's something special waiting for you...
            </p>

          </div>
        )}

        <p className="cafe-footer">
          MADE WITH A LITTLE CARE & LOTS OF SMILES
        </p>

      </div>
    </main>
  );
}

export default CafeMenu;
