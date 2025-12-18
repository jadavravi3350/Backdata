import logo from './logo.svg';
import './App.css';
import { useEffect, useState } from 'react';
import { createConnection } from './CreateConnnection';
import TriggerScroll from './TriggerScroll';


function App() {
  return (
    <div className="App">

     
     <TriggerScroll/>
   {/* <ChatRoom/> */}
    </div>
  );
}

function Chat({roomId})
{
const [serverUrl,setServerUrl] = useState('http://localhost:1234/') 
// console.log(roomId)
 useEffect(()=>{

  const connection =  createConnection(roomId,serverUrl);

  connection.connect();

//  return ()=>{
//   connection.disconnect();
//  }



 },[roomId,serverUrl])

  return(
    <>
   <div>
   Server: 
    <input type="text" onChange={(e)=>{setServerUrl(e.target.value)}} name="" value={serverUrl} />
        <h2>You are in this {roomId}</h2>
   </div>
    </>
  )
}


function ChatRoom()
{
  const [room,setRoom] = useState("");
  const [show,setShow] = useState(false)
  return(
    <>
Choose your room:
    <select onChange={(e)=>{setRoom(e.target.value)}}>
      <option>---Select Room --- </option>
      <option>General</option>
      <option>Music </option>
      <option>Travel </option>
    </select>


<button onClick={()=>{setShow(!show)}}>

{(show)? "Close Chat" :"Open Chat"}

</button>


<Chat roomId={room}/>
    

    
    </>
  )
}

export default App;
