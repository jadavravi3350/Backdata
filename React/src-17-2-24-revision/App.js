import logo from './logo.svg';
import './App.css';
import UserefEx from './UserefEx';
import UsecontextEx from './UsecontextEx';
import { createContext } from 'react';
import UseReducerHook from './UseReducerHook';

export const data = createContext();

function App() {
  return (
    <div className="App">
   
   <h4>Hook Revision</h4>
   {/* <UserefEx/> */}
{/* 
   <data.Provider value={120}>
   <UsecontextEx/>
   </data.Provider> */}

   <UseReducerHook/>
    </div>
  );
}

export default App;
