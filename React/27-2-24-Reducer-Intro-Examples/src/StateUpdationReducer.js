import React, { useReducer } from "react";

const val = { name: "Chirag",age:22 };
function StateUpdationReducer() {
  const reducerFun = (state, action) => {
    switch (action.type) {
      case "test":
        return {
          name:action.xyz
        };
    }
  };
  const [state, dispatch] = useReducer(reducerFun, val);

  return (
    <div>
      <input
        value={state.name}
        onChange={(e) => {
          dispatch({
            type: "test",
            xyz:e.target.value
           
          });
        }}
      ></input>
<button>Increment Age</button>
      {state.name}
      <h4>You are {state.age} years old.</h4>
    </div>
  );
}

export default StateUpdationReducer;
