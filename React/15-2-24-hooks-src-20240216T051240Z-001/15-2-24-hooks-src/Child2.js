import React, { useContext } from 'react'
import { prop } from './UsecontextHook'
import TestCompo from './TestCompo';

function Child2() {
    const p = useContext(prop)
    let x= 12000/2;
  return (
    <div>
        {        
        ((x)? <TestCompo/> :"f")       
        
        }
      CHILD 2 also has now this {p[0].money}
    </div>
  )
}

export default Child2
