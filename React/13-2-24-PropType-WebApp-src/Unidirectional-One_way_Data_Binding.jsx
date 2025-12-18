import React from 'react'
import Child from './Parent-Child'
import Parent from './Parent-Child'

function Unidirectional_One_way_Data_Binding() {
  return (
    <div>
      {/* <Child/> */}
      <Parent property={30000}/>
    </div>
  )
}

export default Unidirectional_One_way_Data_Binding
