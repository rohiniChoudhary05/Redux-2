import { createSlice } from "@reduxjs/toolkit";

export const AuthSlice = createSlice({
  name: " Auth",
  initialState: {
    users: JSON.parse(localStorage.getItem("log user")) || null,
  },
  reducers: {
    SetUser: (state, action) => {
      state.users = action.payload;
    },
    RemoveUser: (state) => {
      state.users = null;
      localStorage.removeItem("log user");
    },
  },
});

export const { SetUser, RemoveUser } = AuthSlice.actions;

export default AuthSlice.reducer;
