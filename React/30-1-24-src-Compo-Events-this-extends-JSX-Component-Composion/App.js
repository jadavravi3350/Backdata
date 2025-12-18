import logo from './logo.svg';
import './App.css';
import FetchApiData from './FetchApiData';
import Compo1, { Compo2 } from './Components';
import Test2 from './Components1';
import Class2, { Class1, Fun1, Fun2 } from './Components2';

function App() {



  return (
    <div className="App">

    <FetchApiData/>
    <Compo1/>
    <Compo2/>
    <Test2/>
    <Fun1/>
    <Fun2 x="12" y="34"/>

    <Class1/>
    <Class2/>
    
    
    </div>
  );
}

export default App;
