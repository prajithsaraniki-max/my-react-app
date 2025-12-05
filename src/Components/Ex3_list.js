import React from 'react'

const Ex3_list = () => {
    const num=[1,2,3,4,5,6]

  return (
    <div>unorder
        <ul>
           {num.map((num)=><li>{num*2}</li>)}
        </ul>
    </div>
  )
}

export default Ex3_list