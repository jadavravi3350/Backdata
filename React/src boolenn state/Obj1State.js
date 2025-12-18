import React, { useState } from 'react'

const intialVal = {
    name:"Jaydeep",
    "age":23,
    address:{
        city:"Ahmedabad",
        area:"CG"
    }
};

function Obj1State() {
   const [data,setData] = useState(intialVal)
  return (
    <div>
      <h3 onClick={()=>{setData({
        ...data,
        name:"xyz",
        address:{
            ...data.address,
            city:"Baroda",
            area:"SG"
        }
        
       

})}}>Details</h3>
      <p>Name: {data.name}</p>
      <p>City: {data.address.city}</p>
      <p>Area: {data.address.area}</p>

    </div>
  )
}

export default Obj1State

