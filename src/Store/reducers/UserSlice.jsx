import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  users: null, // storing single user object
};

const UserSlice = createSlice({
  name: "users", // name stays 'users' for consistency
  initialState,
  reducers: {
    loaduser: (state, action) => {
      state.users = action.payload; // payload is single user object
    },
    logoutuser: (state) => {
      state.users = null;
    },
  },
});

export const { loaduser, logoutuser } = UserSlice.actions;
export default UserSlice.reducer;
