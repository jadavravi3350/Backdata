import React from 'react'

export class StateEx1 extends React.Component {

    state = {name:"Dharmesh"}
  render() {
    return (
      <div>

        <button onClick={()=>{this.setState({name:"Kuchh Aur"})}}>+</button>
        <b>{this.state.name}</b>
        <button  onClick={()=>{this.setState({name:this.state.name + "No Prob" })}}>-</button>
        
      </div>
    )
  }
}

export default StateEx1
