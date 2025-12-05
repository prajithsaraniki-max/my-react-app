import { useState } from "react";
const Input=()=>{
const [password,setpassword] =useState(true)
return (
    <div>
        <input type={password ? "password":"text"}
        placeholder="password" className="input-style"/>
        <button onClick={()=> setpassword(!password)}>show</button>
    </div>
)
}
export default Input





