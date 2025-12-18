import React, { useContext } from 'react'
import { data } from './App'



function Home() {

   const kisiBHiVar =  useContext(data)
  return (
    <div>
      HOME PAGE {kisiBHiVar}
    </div>
  )
}

export default Home
