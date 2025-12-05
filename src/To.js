
// import { useState } from "react"
// import React from 'react'

// const Ex10_Todolistfinal = () => {

//   const [task,settask]=useState("")//input task

//   const[tasklist,settasklist]=useState([])//list of tasks
//   const[editindex,seteditindex] =useState(null)
//   const[edittext,setedittext]=useState('')
//  function add(){
//   settasklist([...tasklist,task])//add task to list
//   settask("")//clear input field
//  }
//  function startedit(index){
//   seteditindex(index)
//   setedittext(tasklist(index))
//  }

//   return (
//     <div>
      
//       <input type='text'value={task} placeholder='enter task'onChange={(e)=>settask(e.target.value)}/>
//       <button onClick={add}>Add</button>
//       <ul>
//         {tasklist.map((i,index)=>(<li key={index}>{i}

//           <button onClick={()=>startedit(index)}>Edit</button>
//           <button>Delete</button>
//         </li>))  }   
//       </ul>
//     </div>
//   )
// }

// export default Ex10_Todolistfinal
// // import React from 'react'

// // const Ex10_Todolistfinal = () => {

// // const[input,setInput]=React.useState('')
// // const[todos,setTodos]=React.useState([])



// // function add(){
// //   setTodos([...todos,input])
// //   setInput('')
// //   console.log(todos);

// // }

// //   return (
// //     <div>      
// //       <input type='text' value={input} placeholder='Enter the todo' onChange={(e)=>setInput(e.target.value)} />
// //       <button onClick={add}>Add</button> 

// //       {
// //         <ul>
// //           {todos.map((i,index)=>
// //           <li key={index}>{i}</li>)}
// //         </ul>
// //       }

// //     </div>
// //   )
// // }

// // export default Ex10_Todolistfinal
// import React from 'react'

// const Ex10_Todolistfinal = () => {

// const[input,setInput]=React.useState('')
// const[todos,setTodos]=React.useState([])

// const [editindex,setEditindex]=React.useState(null)
// const[editText,setEditText]=React.useState('')



// function add(){
//   setTodos([...todos,input])
//   setInput('')
//   console.log(todos);

// }

// function startedit(index){
//   setEditindex(index) //0 
//   setEditText(todos[index])//exercise
// }


// function saveedit(index){
//   let temp=[...todos]
//   temp[editindex]=editText
//   setTodos(temp)
//   setEditindex(null)
// }

//   return (
//     <div>      
//       <input type='text' value={input} placeholder='Enter the todo' onChange={(e)=>setInput(e.target.value)} />
//       <button onClick={add}>Add</button> 

//       {
//         <ul>
//           {todos.map((i,index)=>
//           <li key={index}>

//             {i}
                 
//               {editindex===index ?
//                 (<>
//                     <input type='text' onChange={(e)=>setEditText(e.target.value)}/>
//                     <button onClick={saveedit} >save</button>
//                 </>) :
//                 (<>
//                     <button onClick={()=>startedit(index)}>Edit</button>
//                     <button> Delete</button>
//                 </>
//                 )}

//             </li>)}
//         </ul>
//       }

//     </div>
//   )
// }

// export default Ex10_Todolistfinal
import React from 'react'

const Ex10_Todolistfinal = () => {

const[input,setInput]=React.useState('')
const[todos,setTodos]=React.useState([])

const [editindex,setEditindex]=React.useState(null)
const[editText,setEditText]=React.useState('')



function add(){
  setTodos([...todos,input])
  setInput('')
  console.log(todos);

}

function startedit(index){
  setEditindex(index) //0 
  setEditText(todos[index])//exercise
}


function saveedit(index){
  let temp=[...todos]
  temp[editindex]=editText
  setTodos(temp)
  setEditindex(null)
}

function del(index){
  setTodos(todos.filter((v,i)=>i!==index))
  
} 

  return (
    <div>      
      <input type='text' value={input} placeholder='Enter the todo' onChange={(e)=>setInput(e.target.value)} /><br/>
      <button onClick={add}>Add</button> 

      {
        <ul>
          {todos.map((i,index)=>
          <li key={index}>

            {i}
                 
              {editindex===index ?
                (<>
                    <input type='text' onChange={(e)=>setEditText(e.target.value)}/>
                    <button onClick={saveedit} >save</button><br/>
                </>) :
                (<>
                    <button onClick={()=>startedit(index)}>Edit</button>
                    <button onClick={()=>del(index)}> Delete</button>
                </>
                )}

            </li>)}
        </ul>
      }

    </div>
  )
}

export default Ex10_Todolistfinal