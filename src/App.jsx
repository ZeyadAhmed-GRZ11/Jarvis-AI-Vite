import React, { useState, useEffect } from "react";
import giphy from "./assets/giphy.gif";
import { speak, wishMe, initRecognition } from "../src/system/jarvis";

function App() {
  const [content, setContent] = useState("Click-Speak");
  const recognition = initRecognition(setContent);

  useEffect(() => {
    speak("Initializing JARVIS...");
    speak("AI System is activated...");
    wishMe();
  }, []);

  const startListening = () => {
    setContent("Listening...");
    recognition.start();
  };

  return (
    <section className="main">
      <div className="image-container">
        <div className="image">
          <img src={giphy} alt="image" loading="lazy" />
        </div>
        <h1>J A R V I S</h1>
        <p>I am a Virtual Assistant JARVIS, How may I help you?</p>
      </div>
      <div className="input">
        <button className="talk" onClick={startListening}>
          start
        </button>
        <h1 className="content">{content}</h1>
      </div>
    </section>
  );
}

export default App;