import React, { useState } from 'react'

const Add = () => {
    const[count,setcount]=useState(0);
   const increment=()=>setcount(count +1);
   const decrement=()=> setcount(count -1);


  return (
    <div>
        <h1>counter</h1>
        <button onClick={increment}>increment</button> 
        <button onClick={decrement}>decrement</button>
         {count}
    </div>
  )
}

export default Add