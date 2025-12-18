import { configureStore } from "@reduxjs/toolkit";
import UseReducer, { userSlice } from "./UseReducer";


export const store = configureStore({
    reducer:{
         user:UseReducer
    }
})