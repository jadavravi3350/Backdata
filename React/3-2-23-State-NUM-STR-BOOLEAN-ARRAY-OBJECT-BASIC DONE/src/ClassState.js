import React from "react";
class TestState extends React.Component {
    state = { n: 1 };

    increment = () => {

        // this.setState({n:this.state.n+1})
        // this.setState({n:789})
        // this.setState(()=>(
        //     {n:123}
        // ))

        // this.setState(()=>(
        //     {n:this.state.n+1}
        // ))

        // this.setState((xyz)=>(
        //     //console.log(xyz);//{n:1}
        //     // {n:1}
        //     {n:xyz.n+1}
        // ))

        // this.setState((a)=>a.n+1)
    }

    // decrement = ()=>{
    //     this.setState({n:this.state.n-1})
    // }

    render() {
        return (
            <>
                <button onClick={this.increment}>+</button>
                <h4>{this.state.n}</h4>
                <button onClick={() => { this.setState({ n: this.state.n - 1 }) }}>-</button>
            </>
        )
    }
}

export default TestState;