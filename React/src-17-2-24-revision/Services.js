import React, { useContext } from 'react'
import { data } from './App'


function Services() {
    const val = useContext(data)
  return (
    <div>
      SERVICES {val}
    </div>
  )
}

export default Services
