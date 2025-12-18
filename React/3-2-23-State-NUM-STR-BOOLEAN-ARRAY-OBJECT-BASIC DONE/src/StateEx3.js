import React, { Component } from 'react'

class StateEx3 extends Component {

    state = {obj:{name:"Darshan"}}
  render() {
    return (
      <div>
        
        <b onClick={()=>{this.setState({obj:{name:"Darshan123"}})}}>{this.state.obj.name}</b>
      </div>
    )
  }
}

export default StateEx3
