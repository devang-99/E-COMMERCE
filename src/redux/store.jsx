import { configureStore } from "@reduxjs/toolkit";
import  registerReducer  from "./registerSlice";
import  productReducer from "./productSlice";
import cartReducer from "./cartSlice";


export const store = configureStore({

    reducer:{
        users : registerReducer ,
        products : productReducer ,
        cart: cartReducer,
    }   
 });

