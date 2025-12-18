import logo from './logo.svg';
import './App.css';
import AddTodo from './AddTodo';
import { useState } from 'react';
import TaskList from './TaskList';

let nextId =3;
const intialTodos = [
  {
    "name":"Ravi",
    "id":1
  },
  {
    "name":"Hiren",
    "id":2
  }
]

function App() {

  const [todos,setTodos] = useState(intialTodos)

  const handleAdd =(x)=>{

    // console.log(x)

    setTodos([

      ...todos,
      {
        "name":x,
        "id":nextId++
        
      }
    ])

  } 

  const handleChange = (nextTodo)=>{
    // console.log(nextTodo)

    setTodos(
      todos.map((todo)=>{

        if(todo.id == nextTodo.id)
        {
          return nextTodo;
        }

        else 
        {
          return todo;
        }

      })
    )






  }

 

  const handleDelete = (todoId)=>{

   setTodos( todos.filter((v)=>{
    return v.id!==todoId;
  }))

  }





  return (
    <div className="App">
    

    <AddTodo onAdd={handleAdd}/>
    <TaskList confusion={todos} onchangeTodo={handleChange} ondeleteTodo={handleDelete}/>
    </div>
  );
}

export default App;
