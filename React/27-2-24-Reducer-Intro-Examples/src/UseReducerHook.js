import React from 'react'
import { useReducer } from "react";


const val=1;
function UseReducerHook() {
    const reducerfun = (state,action)=>{
        // console.log(action);/{"xyz":"dharmesh"}
         console.log(action.xyz);//dharmesh
         switch(action.xyz)
         {
          case "dharmesh":
            return state+1;
    
            case "ravinana":
              return state-1;
    
              default: 
              return state;
    
         }
        // console.log(state)
      }
      const [state,dispatch] = useReducer(reducerfun,val)
    
      return (
        <>
        
        <div className="App">
        <button onClick={()=>{dispatch({"xyz":"ravinana"})}}>-</button>
       {state}
       <button onClick={()=>{dispatch({"xyz":"dharmesh"})}}>+</button>
      </div>
        </>
      )
}

export default UseReducerHook
