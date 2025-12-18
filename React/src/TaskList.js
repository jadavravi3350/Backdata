import React, { useState } from 'react'

function TaskList({todos,onChangeTodo,onDeleteTodo}) {
  return (
    <div>

        {/* {console.log(todos)} */}

    {
        todos.map((v)=>(
            // console.log(v.title)
            <li>
                 <Task
                    todo={v}
                
                    />

            </li>
        ))
    }

       
    </div>
  )
}


function Task({todo,onchange,ondelete})
{

   const [edit,setEdit]  = useState(false)

   let content;
   if(edit)
   {
    content = 
   <>
      
      <input 
      value={todo.title} 

      onChange={(e)=>{
        onchange({
            ...todo,
            title:e.target.value
        }

        )}}
      ></input>

    <button onClick={()=>{setEdit(false)}}>Save</button>
   </>

   }
   else 
   {
    content =
        <>
           {todo.title}
     <button onClick={()=>{setEdit(true)}}>Edit</button>
        </>
   }

    return(
    
    <>

      {content }
    <button onClick={()=>{ondelete(todo.id)}} >Delete</button>
    </>)
}

export default TaskList


