import React, { useEffect, useRef } from 'react'

const details = [
    {"title":"TITLE 1",subtitle:"Subtitle 1"},
    {"title":"TITLE 2",subtitle:"Subtitle 2"},
    {"title":"TITLE 3",subtitle:"Subtitle 3"},
    {"title":"TITLE 4",subtitle:"Subtitle 4"}
]

function UserRefEx1() {
    const xRef = useRef();

   useEffect(()=>{
    xRef.current.style.color = "red"
   })

  return (
    <div>
      
        <div ref={xRef}>
            {details.map((items)=>(
               <div >
                 <h2>{items.title}</h2>
                <p>{items.subtitle}</p>
                </div>
            ))}
        </div>

    </div>
  )
}

export default UserRefEx1
