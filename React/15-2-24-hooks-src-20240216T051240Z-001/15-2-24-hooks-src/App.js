import logo from './logo.svg';
import './App.css';
import { useEffect } from 'react';
import MouseMOve_useeffect from './MouseMOve_useeffect';
import UseeffectEX2 from './UseeffectEX2';
import UserREFhook from './UserREFhook';
import UsecontextHook from './UsecontextHook';
import UsereducerHook from './UsereducerHook';

function App() {

  // useEffect(()=>{})
  // useEffect(()=>{},[])
  // useEffect(()=>{},[1,2,3])

  //  useEffect(()=>{})

  return (
    <div className="App">
      {/* <MouseMOve_useeffect/> */}
      {/* <UseeffectEX2/>
      <UserREFhook/>
      <UsecontextHook/> */}

      <UsereducerHook/>
    </div>
  );
}

export default App;
