import React from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

function Home() {
  const users = useSelector((state) => state.user);
//   console.log(users);
const navigate = useNavigate();

const handelEdit = (id)=>{

  navigate('/edituser/'+id)

}
  return (
    <div>
      <div className="container">
        <div>
            <Link to='/adduser' className="btn btn-primary my-2">Add new user</Link>
        </div>
        <div className="row justify-content-center">
          <div className="col-6">
            <table className="table">
              <thead>
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">Name</th>
                  <th scope="col">Email</th>
                  <th scope="col">Handle</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user)=>(
                    <tr key={user.id}>
                    <th scope="row">{user.id}</th>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <button className="btn btn-info">View</button>
                      <button onClick={()=>{handelEdit(user.id)}} className="btn btn-success mx-2">Edit</button>
                      <button className="btn btn-danger">Delete</button>
                    </td>
                  </tr> 

                ))}                             
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
