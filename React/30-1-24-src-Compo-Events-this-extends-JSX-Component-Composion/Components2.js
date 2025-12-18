import React from "react"


export function Fun1()
{

        // function t()
        // {
        //     alert("h1")
        // }
    
    return(
        <>
        <h3 id="op" onClick={()=>{alert("h1")}}>Fun1</h3>
        </>
    )
}

export function Fun2({x,y})
{

    const a = ()=>{
        alert("x=12")
    }
    return(
        <>
            <b onClick={a}>{x}</b>
            {/* <li onMouseEnter={()=>{alert("B=34")}}>{y}</li> */}
        </>
    )

}

export class Class1 extends React.Component
{

    p = ()=>{
        alert("hello Class 1")
    }


    render()
    {
        return(
            <>
            <h3 onClick={this.p}>Class1</h3>
            </>
        )
    }
}

class Class2 extends React.PureComponent
{
    render()
    {
        return(
            <>
            <h3 onMouseEnter={()=>{alert("class 2")}}>Class2</h3>
            </>
        )
    }
}

export default Class2;