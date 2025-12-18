import React, { useState } from 'react'
import AddTitle from './AddTitle';
import TaskList from './TaskList';


let nextId =4;
const intialTodos = [
    {title:"Apple",id:1},
    {title:"Mango",id:2},
    {title:"Orange",id:3}
];



function ArrayState() {

  const[todos,setTodos] =  useState(intialTodos);
  console.log(todos)

    const handleAdd =(title)=>{
        // console.log(title);//""mango

        setTodos([
            ...todos,
            {   id:nextId++,
                title:title
            }
        ])


    }
  return (
    <div>
      <AddTitle onAdd={handleAdd}/>
      <TaskList todos={todos}/>
    </div>
  )
}

export default ArrayState
