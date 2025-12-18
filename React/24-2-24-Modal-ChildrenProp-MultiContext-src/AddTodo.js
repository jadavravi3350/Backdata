import React, { useState } from 'react'

function AddTodo({onAdd}) {

    const [title,setTitle]  = useState("")

  return (
    <div>
        <input
        value={title}
        onChange={(e)=>{setTitle(e.target.value)}}
        ></input>


        <button onClick={()=>{
            onAdd(title)
        }}>Add</button>
     {/* {title} */}

    </div>
  )
}

export default AddTodo


