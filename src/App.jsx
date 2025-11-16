import React, { useState } from "react";
import "./App.css";

function App() {
  const [textToTranslate, setTextToTranslate] = useState("");
  const [translation, setTranslation] = useState("");
  const [pronunciation, setPronunciation] = useState("");
  const [showPronunciation, setShowPronunciation] = useState(true);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleTranslate = async () => {
    setLoading(true);
    setTranslation("");
    setPronunciation("");
    setCopied(false);

    try {
      const order = { text: textToTranslate };
      const res = await fetch("http://127.0.0.1:8000/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(order),
      });
      const data = await res.json();
      setTranslation(data.translation || "");
      setPronunciation(data.pronunciation || "");
    } catch (err) {
      console.error(err);
      setTranslation("Translation failed. Try again.");
      setPronunciation("");
    } finally {
      setLoading(false);
    }
  };

  const handleCopyPronunciation = async () => {
    if (!pronunciation) return;
    try {
      await navigator.clipboard.writeText(pronunciation);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore copy errors
    }
  };

  return (
    <div className="page-inner">
      <div className="App">
        <header className="hero">
          <div className="hero-inner">
            <h1 className="title">
              Polyglot <span className="accent">Sensei</span>
            </h1>
            <div className="badge" aria-hidden>
              <svg viewBox="0 0 64 64" className="badge-ico" focusable="false">
                <path d="M32 4c6 0 10 4 10 10s-4 10-10 10-10-4-10-10S26 4 32 4z" />
                <path d="M12 48c0-11 9-20 20-20s20 9 20 20H12z" />
              </svg>
            </div>
          </div>
        </header>

        <main className="container">
          {/* Input card */}
          <section className="card input-card" aria-label="Translate input" style={{minWidth:320}}>
            <label className="label">Enter your text to translate:</label>
            <textarea
              className="input-area"
              rows="8"
              value={textToTranslate}
              onChange={(e) => setTextToTranslate(e.target.value)}
              placeholder="Type English here..."
              aria-label="Text to translate"
            />
            <div className="controls">
              <button
                className={`btn translate-btn ${loading ? "loading" : ""}`}
                onClick={handleTranslate}
                disabled={loading || !textToTranslate.trim()}
              >
                <span className="btn-arc" />
                {loading ? "Translating…" : "Translate"}
              </button>

              <label className="toggle">
                <input
                  type="checkbox"
                  checked={showPronunciation}
                  onChange={() => setShowPronunciation((s) => !s)}
                  aria-label="Show pronunciation"
                />
                <span>Show pronunciation</span>
              </label>
            </div>
          </section>

          {/* Result card */}
          <section className="card result-card" aria-live="polite" style={{minWidth:320}}>
            <h2 className="result-heading">Here is the response:</h2>

            <div className="translation-block">
              <p className="japanese">{translation || "—"}</p>

              <div className="pronunciation-row" style={{marginTop:12}}>
                {showPronunciation && (
                  <p className="pronunciation" style={{margin:0}}>
                    {pronunciation || ""}
                  </p>
                )}

                {showPronunciation && pronunciation && (
                  <button
                    className="copy-btn"
                    onClick={handleCopyPronunciation}
                    aria-label="Copy pronunciation"
                    title="Copy pronunciation"
                  >
                    {copied ? "Copied" : (
                      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
                        <path d="M16 1H4a2 2 0 0 0-2 2v12h2V3h12V1z" />
                        <path d="M20 5H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm0 16H8V7h12v14z" />
                      </svg>
                    )}
                  </button>
                )}
              </div>
            </div>
          </section>
        </main>

        <footer className="footer">
          <p className="footer-note">
            <span className="jp-serif">和</span> Japanese • Hepburn romaji
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
