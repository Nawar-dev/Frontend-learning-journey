import { createSlice } from "@reduxjs/toolkit";

export const toastSlice = createSlice({
  name: "toast",
  initialState: {
    open: false,
    msg: "",
  },
  reducers: {
    show: (state, action) => {
      state.msg = action.payload;
      state.open = true;
    },
    hide: (state, action) => {
        state.open = false;
    }
  },
});

export const {show, hide} = toastSlice.actions;
export default toastSlice.reducer;