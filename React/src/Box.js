import React, { useEffect, useRef } from 'react'

function Box() {

  const divRef = useRef();
  useEffect(()=>{    

    const div = divRef.current;
    const observer = new IntersectionObserver((entries)=>{

        // console.log(entries)
        const entry = entries[0];

        if(entry.isIntersecting)
        {
          document.body.style.color ="white"
          document.body.style.background ="black"
        }
        else 
        {
          document.body.style.color ="black"
          document.body.style.background ="white"
        }


    },{
      threshold:1
    })
    observer.observe(div)

 })
    
    // console.log(divRef.current)
  return (
    <div ref={divRef} style={{
        height:100,
        width:"100px",
        "background":"blue"
    }}>
      
    </div>
  )
}

export default Box
