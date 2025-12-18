import logo from './logo.svg';
import './App.css';
import { useState } from 'react';


function App() {
  const [pos,setPos]= useState({x:0,y:0})


  const test =(e)=>{

    setPos({
      x:e.clientX,
      y:e.clientY
    })

  }

  window.addEventListener("mousemove",test)

  return (
 
<div style={{
  height:20,
  width:"20px",
  background:"blue",
  transform:`translate(${pos.x}px,${pos.y}px)`,
  position:"absolute",
  top:-9,
  left:-9
}}>
   
</div>
 
  );
}

export default App;
