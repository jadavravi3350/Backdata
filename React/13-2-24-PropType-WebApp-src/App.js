import logo from './logo.svg';
import './App.css';
import PropEx1 from './PropEx1';
import PropEx2 from './PropEx2';
import Unidirectional_One_way_Data_Binding from './Unidirectional-One_way_Data_Binding';
import WebsiteLayout from './WebsiteLayout';

function App() {
  return (
    <div className="App">
    <h1>PROP REVISION</h1>
    {/* <PropEx1 x={12} y={"y"} z={
      'Dharmesh'
    }/> */}

    {/* <PropEx2 name="Ravi" age={2} course={"React"}/> */}

    {/* <PropEx2/> */}

    {/* <Unidirectional_One_way_Data_Binding/> */}

    <WebsiteLayout/>
    </div>
  );
}

export default App;
