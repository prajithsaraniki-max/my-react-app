import React, { useRef } from 'react'

const Ex12_UseRef = () => {
 const inputref=useRef(null)


 const handlefocus=()=>{
  inputref.current.focus()
  inputref.current.style.backgroundColor="yellow";

 }
return (
    <div>
      <input ref={inputref} type='text'/>
    <button onClick={handlefocus}>click</button>
    </div>
  )
}

export default Ex12_UseRef