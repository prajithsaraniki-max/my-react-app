import React, { useState } from 'react'

const Ex2usestatecounter = () => {
    const[counter,setcounter]=useState(1)
    function click(){
        setcounter(counter+1)
        setcounter(counter-1)
    }
  return (
    <div >
        {counter}
        <button onClick={click}>add</button>
        <button onClick={click}>decrease</button>
    </div>
  )
}

export default Ex2usestatecounter