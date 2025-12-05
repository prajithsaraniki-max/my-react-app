import React, { useState } from 'react'
import { MdWavingHand } from "react-icons/md";

const Show = () => {
    const[show,setshow]=useState(true);
  return (
    <div>
        <button onClick={()=>  setshow(!show)} style={{background :"lightblue"}}>
            {show ? "hide":"show"}Text
            </button>
        {show &&  <p>hi <MdWavingHand />
</p>}
    </div>
  )
}

export default Show