import { createSlice } from "@reduxjs/toolkit";
import { users } from "./UserData";


export const userSlice = createSlice({
    name:"user",
    initialState:users,
    reducers:{

        addUser: (state,action)=>{
            // console.log(state)
            state.push(action.payload)
            // console.log(action.payload)

        },

        editUser: (state,action)=>{
            // console.log(state)
            // state.push(action.payload)

            const {id,name,email,phone} = action.payload
            // console.log(id,name,email,phone);
            console.log(id)
            console.log(name)

           const user1 =  state.find((user)=>{
                return user.id == id
            })           

            if(user1)
            {
                user1.name=name;
                user1.email=email;
                user1.phone=phone
            }


            // console.log(action.payload)
        },

        // deleteUser: (state,action)=>{

        // }

       
    }
})

export const {addUser,editUser} = userSlice.actions
export default userSlice.reducer;