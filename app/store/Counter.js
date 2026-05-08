import { createSlice } from "@reduxjs/toolkit";
   const initialState = {

single:{},
multi:""
}
const counterSlice = createSlice({

  name: "counter",
  initialState,
  reducers: {
  
Single:(state,action)=>{
  state.single=action.payload
},
Dynmic:(state,action)=>{
  state.multi=action.payload
}

  },
});

export const {Single,Dynmic } = counterSlice.actions;
export default counterSlice.reducer;