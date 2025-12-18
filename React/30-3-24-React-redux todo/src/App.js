import logo from './logo.svg';
import './App.css';
import "../node_modules/bootstrap/dist/css/bootstrap.css"
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Home from './Home';
import AddUser from './AddUser';
import EditUser from './EditUser';

function App() {
  return (
    <div className="App">
    
    <BrowserRouter>
    <Link to="/home">HOME</Link>
    <Routes>
      <Route path='/home' element={<Home/>}></Route>
      <Route path='/adduser' element={<AddUser/>}></Route>
      <Route path='/edituser/:id' element={<EditUser/>}></Route>
    </Routes>
    </BrowserRouter>
    </div>
  );
}

export default App;
