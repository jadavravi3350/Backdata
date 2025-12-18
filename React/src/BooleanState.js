import React from 'react'
import { useState } from 'react';

function BooleanState() {

    const [chk,setChk] =  useState(false);

    // const handleClick = (e)=>{
    //   // setChk(true)
    //  // console.log(e.target.checked);//true/false
    //   setChk(e.target.checked)
    // }
  
  return (
    <div>
       {(chk)? "t":"TEST"}

<input
 type='checkbox'
 onChange={(e)=>{setChk(e.target.checked)}}
 

 
 ></input>

{/* <button onClick={handleClick}>Test Boolean</button> */}
    </div>
  )
}

export default BooleanState
