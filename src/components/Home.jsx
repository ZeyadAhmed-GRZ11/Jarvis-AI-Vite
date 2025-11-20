import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap-icons/font/bootstrap-icons.css";
import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import giphy from "../assets/giphy.gif";
import gif from "../../public/gif.mp4";
import { speak, wishMe, initRecognition } from "../system/jarvis";


function Home() {

      
      const [content, setContent] = useState("Click to Speak");
      const recognition = initRecognition(setContent);
    
      useEffect(() => {
           wishMe();
      }, []);      

      const startListening = () => {
        setContent("Listening...");
        recognition.start();
      };

  return (
    <div>

         <section className="main">
        <div className="image-container">
          <div className="image">
            <img src={giphy} alt="image" loading="lazy" />
            {/* <video  autoPlay loop muted controls={false} >
              <source src={gif} />
            </video> */}
          </div>
          <h1>J A R V I S</h1>
          <p>I am a Virtual Assistant JARVIS, How may I help you?</p>
        </div>
        <div className="input">
          <button className="talk" onClick={startListening}>
            <h1 id="click-speak" className="content">{content}</h1>
          </button>

           {/* <h1 id="click-speak" className="content">{content}</h1> */}
          
        </div>
      </section>
    
     
    </div>
  );
}

export default Home;