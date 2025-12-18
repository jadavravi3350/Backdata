import React, { Component } from 'react'
import PropTypes from "prop-types";
class PropEx2 extends Component {
   
  
  render() {
    return (
      <div>
            { this.props.name}
            <h3>{ this.props.age}</h3>
            { this.props.course}
      </div>
    )
  }
}

PropEx2.defaultProps = {
    name:"hello",
    age:23,
    course:["wd","react"]

}

PropEx2.propTypes = {
    name:PropTypes.string,
    age:PropTypes.number,
    course:PropTypes.array
}

export default PropEx2
