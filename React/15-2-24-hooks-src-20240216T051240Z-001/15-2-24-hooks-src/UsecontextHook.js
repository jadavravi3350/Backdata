import React, { createContext } from 'react'
import ParentCompo from './ParentCompo'

export const prop = createContext();

function UsecontextHook() {
  return (
    <div>
    <h1>
    USECONTEXT EXAMPLE
    <prop.Provider value={[{money:12000,"property":"4-5Bunglows"}]}>
         <ParentCompo/>
    </prop.Provider>
    </h1>
    </div>
  )
}

export default UsecontextHook
