import logo from "./logo.svg";
import "./App.css";
import KeypProp from "./KeypProp";
import PropFunction, { Test } from "./PropFunction";

function App() {
  return (
    <div className="App">
   <KeypProp/>
   <PropFunction y={"123"} a={12} b = {[12,345,56]}/>
    <Test/>
  
    </div>
  )
}

export default App;
