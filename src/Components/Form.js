import React from 'react'
import { useState } from 'react'
function Form() {
  const[name ,Setname]=useState({
    name:'',
    email:'',
    message:''
  })
  const handlechanges=(e)=>{
    Setname({...name,[e.target.name]:[e.target.value]})
  }
  return (
    <div>
      <h1 >simple form</h1>
      <form>
        
        <label>firstname:</label>
        <input type="text" placeholder="firstname"name="name"onChange={handlechanges}/>{name.name}<br/><br/>
        <label>email</label>
        <input type="text"placeholder="email"name="email" onChange={handlechanges}/>{name.email}<br/><br/>
        <label>message:</label>
        <input type="message"placeholder="type"name="message"onChange={handlechanges}/>{name.message}<br/><br/>
       < button style={{backgroundColor:"lightblue"}}>submit</button>
      
      </form>
      
    </div>
    
  )
}

export default Form