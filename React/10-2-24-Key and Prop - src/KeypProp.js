import React from 'react'


const i = [
    {"t":"Apple",id:1},
    {"t":"Apple1",id:2},
    {"t":"Apple2",id:3}
  ]
  
function KeypProp() {
  return (
    <div>
      
         {/* {console.log(i)}
       */}

      {

      i.map((todo,ksdfh)=>(

      <div key={ksdfh}>
          <li>
         {todo.t}
        </li>
        </div>

      ))
      }

    </div>
  )
}

export default KeypProp

   {/* {console.log(i)}
       */}

      {

      i.map((todo,ksdfh)=>(

      <div key={ksdfh}>
          <li>
         {todo.t}
        </li>
        </div>

      ))
      }
