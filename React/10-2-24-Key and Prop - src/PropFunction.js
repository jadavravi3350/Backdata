import React from 'react'

function PropFunction({y,a,b}) {

    function T(x)
    {
        console.log(x)
    }
  return (
    <div>
      
    <h1 onClick={T(123)}>Hello {y+" "+ a +" " +b}</h1>

    </div>
  )
}

export default PropFunction

export class Test extends React.Component
{

    constructor()
    {
        super();
        this.prop ="hi";
    }

    render(){

        return(
            <>
                <h1>Hello Class {this.prop}</h1>
            </>
        )
    }
}
