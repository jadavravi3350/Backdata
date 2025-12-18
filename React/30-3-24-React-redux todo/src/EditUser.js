import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { editUser } from "./UseReducer";
import { useNavigate, useParams } from "react-router-dom";


function EditUser() {

    const {id} = useParams();
   // console.log(id);//1
    const users = useSelector((state) => state.user);
    // console.log(users)

    const existingUser = users.filter((user)=>{
        return user.id == id
    })
    
    // arr = [1,2,3]
    // const [x,y] = arr
    //console.log(existingUser[0]);//array 

    const {name,email,phone} = existingUser[0]
    // console.log(name,email)

    const [id1,setId] = useState(id) 
    const [uname,setuName] = useState(name) 
    const [uemail,setuEmail] = useState(email) 
    const [uphone,setuPhone] = useState(phone) 

    const dispatch = useDispatch();
    const nav = useNavigate();
   
    const handleSubmit = (e)=>
    {
        e.preventDefault();
        dispatch(editUser({id:id1,name:uname,email:uemail,phone:uphone}));
        nav('/home')

    }
  return (
    <div>
   
   <div className="container text-start">
   <div>
      <h1>Edit User</h1>
    </div>
    <div className="row justify-content-center">
        <div className="col-6">
        <form onSubmit={handleSubmit}>

        <div className="form-group">
          <label>Id</label>
          <input
            type="text"
            value={id1}
            onChange={(e)=>{setId(e.target.value)}}
            disabled
            className="form-control"
            id="exampleInputPassword1"
            placeholder="Name"
          />
        </div>


        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            value={uname}
            onChange={(e)=>{setuName(e.target.value)}}

            className="form-control"
            id="exampleInputPassword1"
            placeholder="Name"
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="text"
            value={uemail}
            onChange={(e)=>{setuEmail(e.target.value)}}

            className="form-control"
            id="exampleInputPassword1"
            placeholder="Email"
          />
        </div>

        <div className="form-group">
          <label>Phone</label>
          <input
            type="text"
            value={uphone}
            onChange={(e)=>{setuPhone(e.target.value)}}

            className="form-control"
            id="exampleInputPassword1"
            placeholder="phone"
          />
        </div>

        <button type="submit" className="btn btn-primary my-3">
          Update
        </button>
      </form>
        </div>
    </div>

   </div>
    </div>
  );
}

export default EditUser;
