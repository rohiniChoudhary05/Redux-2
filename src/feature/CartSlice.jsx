import { createSlice } from '@reduxjs/toolkit'


export const  CartSlice  = createSlice({
    name: " cart",
    initialState:{
        CartItem : []
    },
     reducers:{
        AddCart: (state, action) =>{
          state.CartItem.push(state.action)
        },
        RemoveCart:(state) =>{
            state.CartItem = []
        } 
     }
})
 export const {AddCart, RemoveCart}  = CartSlice.actions

 export default CartSlice.reducer