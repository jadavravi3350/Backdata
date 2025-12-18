import React, { useState } from 'react'

function AddTitle({onAdd}) {
   const [title,setTitle]=  useState("");
  return (
    <div>
        Add Items: <input
         type='text'
         value={title}
         onChange={(e)=>{setTitle(e.target.value)}}
         ></input>


        <button onClick={()=>{
            onAdd(title);//onadd("")
        }}>Add</button>
      
    </div>
  )
}

export default AddTitle
