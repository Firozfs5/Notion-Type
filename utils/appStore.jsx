import { configureStore } from "@reduxjs/toolkit";
import todoCardReducer from "../utils/todoCardSlice"

let appStore=configureStore({
    reducer:{
        todoCard:todoCardReducer
    }
})

export default appStore;