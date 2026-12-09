import { configureStore } from "@reduxjs/toolkit";
import cartReducers from "./Cartslice"
const store = configureStore({
    reducer: {
        cart: cartReducers
    }
});

export default store;