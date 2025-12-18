import React, { Component } from 'react'

class StateEx4 extends Component {

    state = {bol:false}
  render() {
    return (
      <div>

        <input  type='checkbox'  onChange={
            (e)=>
            {
                this.setState({bol:(e.target.checked)? "hello" : "hi"})
                // this.setState({bol:true});

                // console.log(e.target.checked)
                // 
                
            }}></input>
            <b>{this.state.bol}</b> 
            {/* {true} */}

            {(this.state.bol) ? "true123" :"false123"}
      </div>
    )
  }
}

export default StateEx4
