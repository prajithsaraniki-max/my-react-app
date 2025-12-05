import React, { useState } from 'react'

const Toggle = () => {
    const[toggle,settoggle]=useState("on")

  return (
    <div>Toggle
        <button onClick={()=>toggle ==="on"?settoggle("off"):settoggle("on")}>{toggle} </button>
    </div>
  )
}

export default Toggle