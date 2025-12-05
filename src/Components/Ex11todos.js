import React, { useState } from 'react'

const Ex11todos = () => {
    const[input,setInput]=useState('')
    const[todos,setTodos]=useState([])
    const[editindex,seteditindex]=useState(null)
    const[edittext,setedittext]=useState('')
    function add(){
        if(input.trim() ==='')return
        setTodos([...todos,input])
        setInput('')
    }
    function startedit(index){
      seteditindex(index)
      setedittext(todos[index])
    }
    function saveedit(index){
      let temp=[...todos];
      temp[editindex]=edittext;
      setTodos(temp)
      seteditindex(null)
      setedittext('')
}

    function del(index){
        setTodos(todos.filter((v,i)=>i!==index))

    }
     
  return (
    <div>
        <input type="text" value={input}placeholder="enter task"onChange={(e)=>setInput(e.target.value)}/>
        <button onClick={add}>add</button>
        {
        <ul style={{ padding: 0, listStyle: 'none' }}>
        {todos.map((i,index)=><li key={index}>{i}
          {editindex===index ?
          (<>
          <input type="text"onChange={(e)=>setedittext(e.target.value)}/>
          <button onClick={saveedit}>save</button>
          </>
          ):(
          <>
          <button onClick={()=>startedit(index)}>edit</button>
          <button onClick={()=>del(index)} >del</button>
          </>
        )}
        </li>
        )}
        
        </ul>
      }
    </div>
    
  )}

export default Ex11todos