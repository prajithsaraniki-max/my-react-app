import React from 'react'
import { useEffect } from 'react'

const Usefect = () => {
    
//no dependencies
 useEffect(()=>{
    console.log("hello")
 })
 useEffect(()=>{
    console.log("hello")
 },[])
 useEffect(()=>{
    alert("hi")
 }) 
  return (
    <div>Usefect</div>
  )
}

export default Usefect


 


