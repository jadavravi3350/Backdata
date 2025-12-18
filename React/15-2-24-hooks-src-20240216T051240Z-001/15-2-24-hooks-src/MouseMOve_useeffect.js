import React, { useEffect, useState } from 'react'

function MouseMOve_useeffect() {

    const [p,seTP] = useState({x:0,y:0})

    useEffect(()=>{
        const handleMove = (e)=>{
            seTP({
                x:e.clientX,
                y:e.clientY 
               })
        }
    
        window.addEventListener("mousemove",handleMove)
    })

   

  return (
    <div style={{
        height:"20px",
        width:20,
        background:"Blue",
        transform:`translate(${p.x}px,${p.y}px)`
    }}>
      
    </div>
  )
}

export default MouseMOve_useeffect
