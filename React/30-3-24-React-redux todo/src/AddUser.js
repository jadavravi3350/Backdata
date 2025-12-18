import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "./UseReducer";
import { useNavigate } from "react-router-dom";


function AddUser() {
    const users = useSelector((state) => state.user);
    console.log(users)

    const [name,setName] = useState("") 
    const [email,setEmail] = useState("") 
    const [phone,setPhone] = useState("") 

    const dispatch = useDispatch();
    const nav = useNavigate();
    let i=3;
    const handleSubmit = (e)=>
    {
        e.preventDefault();
        dispatch(addUser({id:users.length+1,name:name,email:email,phone:phone}));
        nav('/home')

    }
  return (
    <div>
   
   <div className="container text-start">

    <div>
      <h1>Add User</h1>
    </div>
    <div className="row justify-content-center">
        <div className="col-6">
        <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            value={name}
            onChange={(e)=>{setName(e.target.value)}}

            className="form-control"
            id="exampleInputPassword1"
            placeholder="Name"
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="text"
            value={email}
            onChange={(e)=>{setEmail(e.target.value)}}

            className="form-control"
            id="exampleInputPassword1"
            placeholder="Email"
          />
        </div>

        <div className="form-group">
          <label>Phone</label>
          <input
            type="text"
            value={phone}
            onChange={(e)=>{setPhone(e.target.value)}}

            className="form-control"
            id="exampleInputPassword1"
            placeholder="phone"
          />
        </div>

        <button type="submit" className="btn btn-primary my-3">
          Add
        </button>
      </form>
        </div>
    </div>

   </div>
    </div>
  );
}

export default AddUser;
