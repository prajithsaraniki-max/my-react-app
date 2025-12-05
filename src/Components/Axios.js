import React, { useState } from "react";

function ProverbApp() {
  const [quote, setQuote] = useState("");
  
  async function fetchQuote() {
    
      const res = await fetch("https://raw.githubusercontent.com/prajithsaraniki-max/proverb-api/refs/heads/main/proverbs.json");
      const data = await res.json();
    
      const randomIndex = Math.floor(Math.random() * data.proverbs.length);
  setQuote(data.proverbs[randomIndex]);

    } 
  

  return (
    <div style={{ color: "green", textAlign: "center", padding: "20px" }}>
      <h1>Proverb / Quote Generator</h1>
      <button
        onClick={fetchQuote}
        style={{
          background: "pink",
          padding: "10px 20px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Get Proverb
      </button>
      {quote && (
        <p style={{ marginTop: "20px", fontSize: "18px" }}>
          “{quote}” 
        </p>
      )}
    </div>
  );
}

export default ProverbApp;
