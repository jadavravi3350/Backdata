import React, { useEffect, useState } from 'react'

function UseeffectEX2() {

    const [num,setNum] = useState(12);

   
    useEffect(()=>{
     
          console.log(num)
           
    },[num,[12,2,3]])
  return (
    <div>
      {num}
      {/* <button onClick={test}>Click Me</button> */}
    </div>
  )
}

export default UseeffectEX2
