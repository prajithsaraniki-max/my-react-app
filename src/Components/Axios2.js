
import React, { useEffect, useState } from "react";
import axios from "axios";
import { BsEmojiLaughing } from "react-icons/bs";


function QuoteApp() {
  const [quote, setQuote] = useState("");

  const fetchQuote = async () => {
  const res = await axios.get("https://api.chucknorris.io/jokes/random");
  setQuote(res.data.value);
};


  useEffect(() => {
    console.log("hi");
    alert("LAUGH!LAUGH!LAUGH!")
    fetchQuote();
  }, []);

  return (
    <div style={{textAlign:"center",color:"green"}}>
      <h1>JOKES <BsEmojiLaughing />
</h1>
      <button onClick={fetchQuote} style={{background:"lightgreen",padding:"10px 20px"}}>New JOKES</button>
      <p>{quote}</p>
    </div>
  );
}

export default QuoteApp;

  
