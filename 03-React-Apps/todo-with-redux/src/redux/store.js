import { configureStore } from "@reduxjs/toolkit";
import todosReducer from "./todosSlice";
import toastReducer from "./toastSlice"

export default configureStore({
  reducer: {
    todos: todosReducer,
    toast: toastReducer
  },
});
