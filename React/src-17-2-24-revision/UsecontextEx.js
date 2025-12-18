import React, { useContext } from 'react'
import Home from './Home'
import About from './About'
import Services from './Services'
import BLogs from './BLogs'
import { data } from './App'



function UsecontextEx() {

    const val = useContext(data)
  return (
    <div>
        {val}
      <Home/>
      <About/>
      <Services/>
      <BLogs/>
    </div>
  )
}

export default UsecontextEx
