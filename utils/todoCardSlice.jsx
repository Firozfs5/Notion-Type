import { createSlice } from "@reduxjs/toolkit";
import mockData from '../src/components/mockData/cardMockData'
let todoCardSlice=createSlice({
    name:'todoCard',
    initialState:{
        todoCardData:[...mockData]
    },
    reducers:{
        changeName:(state,action)=>{
            console.log("changeName",state,action);
        },
        changePriority:(state,action)=>{
            console.log("chnage priority",state,action)
        }
    }

})

export default todoCardSlice.reducer;

export const {changeName,changePriority}=todoCardSlice.actions;