import { createSlice } from '@reduxjs/toolkit'

 const toggleSlice = createSlice({
    name: "Toggle",
    initialState:{
        toggle:false
    },
     reducers:{
        setToogle:(state ,action) =>{
      state.toggle = action.payload
     }
     }
 })

 export const {setToogle} = toggleSlice.actions

 export default toggleSlice.reducer