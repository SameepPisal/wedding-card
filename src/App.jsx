
import { useState } from "react";
import "./App.css";

export default function App() {
  const [opening, setOpening] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const openInvitation = () => {
    if (opening) return;

    setOpening(true);

    setTimeout(() => {
      setRevealed(true);
    }, 1700);
  };

  const restart = () => {
    setOpening(false);
    setRevealed(false);
  };

  return (
    <main className="invitation">

      {!revealed ? (
        <section className="cover">

          <div className="ornament top-ornament">✥ ❀ ✥</div>

          <div className="door-container">

            <div className={`door left-door ${opening ? "open-left" : ""}`}>
              <div className="door-pattern">
                <span>❀</span>
                <span>✥</span>
                <span>❀</span>
              </div>
            </div>

            <div className={`door right-door ${opening ? "open-right" : ""}`}>
              <div className="door-pattern">
                <span>❀</span>
                <span>✥</span>
                <span>❀</span>
              </div>
            </div>

            <button
              className={`seal ${opening ? "seal-open" : ""}`}
              onClick={openInvitation}
              aria-label="Open wedding invitation"
            >
              <span className="seal-symbol">✥</span>
              <span className="seal-text">OPEN</span>
            </button>

          </div>

          <div className="cover-instruction">
            {opening ? "Opening your invitation..." : "TAP TO OPEN YOUR INVITATION"}
          </div>

          <div className="ornament bottom-ornament">✥ ❀ ✥</div>

        </section>
      ) : (

        <section className="reveal-screen">
          <div className="reveal-frame">
            <div className="reveal-flower">❀</div>
            <h1>Your Invitation</h1>
            <p>A beautiful celebration awaits...</p>
            <div className="reveal-divider">✥ ❀ ✥</div>
            <button onClick={restart} className="replay">
              Replay opening
            </button>
          </div>
        </section>

      )}

    </main>
  );
}
