import React, { Component } from 'react'

export default class StateEx2 extends Component {
    state = {arr:[12,34,"hi"]}
  render() {
    return (
      <div>
        
        <h1 onClick={()=>{this.setState({arr:[1122,34,"hi123"]})}}>Change Array State</h1>

        <h5>Array : {this.state.arr.join(" ")}</h5>
      </div>
    )
  }
}


