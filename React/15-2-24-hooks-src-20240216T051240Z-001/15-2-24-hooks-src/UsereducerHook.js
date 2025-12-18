import React, { useReducer } from 'react'

/*
 const reducerFun = (state,action)=>{}

 firstPara = initialVal(STATE)
 SecondPara = {"x":"dfgkj"} ACTION 

 dispatch buttonCLICK ==> action ==> {} ==> second para
 useReducer(reducerFun,initialVal);

*/

const val ={num:0};


function UsereducerHook() {

  function functionReducer(state,action){

    switch(action.type)
    {
      case "inc":
        return {num:state.num+1}

        case "dec":
        return {num:state.num-1}

       default:
        return state
    }

  }

  const [state,dispatch] = useReducer(functionReducer,val)

    
  return (
    <div>
      <button onClick={()=>{dispatch({"type":"inc"})}}>+</button>
        <h2>{state.num}</h2>
        <button onClick={()=>{dispatch({"type":"dec"})}}>-</button>
    </div>
  )
}

export default UsereducerHook
