import React, { useState } from 'react'

const Calculator = () => {
    const [a,setA]=useState("");
    const [b,setB]=useState("");
    const [result,setResult]= useState(null);

    function calculate(type) {
        if (type === "add"){
              setResult(Number(a)+Number(b));
        }else if(type ==="sub")
            {
      setResult(Number(a)-Number(b));}
    }

  return (
    <div style={{padding:"20px"}}>
        <h1>Calculator</h1>
        <input type="number" placeholder="First number" onChange={(e)=>setA (e.target.value)}/>
         <input type="number" placeholder="second number" onChange={(e)=>setB (e.target.value)}/>
    <button onClick={()=>calculate("add")}style={{background:"lightgreen"}} >add</button>
    <button onClick={()=>calculate("sub")}>sub</button>
    <h3>result:{result}</h3>
    </div>

  )
}

export default Calculator