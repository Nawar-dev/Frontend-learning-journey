import TodoList from "./components/TodoList";
import "./App.css";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import MySnackBar from "../src/components/MySnackBar";

//REDUX
import { useDispatch, useSelector } from "react-redux";
import { hide } from "./redux/toastSlice";

const theme = createTheme({
  typography: {
    fontFamily: ["Alexandria"],
  },
  palette: {
    primary: {
      main: "#dd2c00",
    },
  },
});

export default function App() {
  const {open ,msg} = useSelector((state) => {
    return state.toast;
  });
  const dispatch = useDispatch();
  const handleClose = () => {
    dispatch(hide());
  }
  return (
    <ThemeProvider theme={theme}>
          <div
            className="App"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "100vh",
              backgroundColor: "#191b1f",
              textAlign: "center",
              direction: "rtl",
            }}
          >
            <TodoList />
          </div>
        <MySnackBar open={open} message={msg} onClose={handleClose}/>
    </ThemeProvider>
  );
}
