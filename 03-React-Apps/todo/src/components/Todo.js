import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";


import { useTodosDispatch } from "../contexts/TodosContext";
import { useToast } from "../contexts/ToastContext";

// ICONS
import CheckIcon from "@mui/icons-material/Check";
import IconButton from "@mui/material/IconButton";
import ModeEditOutlineOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";


export default function Todo({ todo, showDeleteDialog, showUpdateDialog }) {
  const dispatch = useTodosDispatch();
  const { showHideToast } = useToast();

  //  EVENT HANDLERS
  function handleCheckClick() {
    dispatch({ type: "toggledCompleted", payload: todo });
    showHideToast("تمت التعديل بنجاح");
  }

  function handleDeleteClick() {
    showDeleteDialog(todo);
  }

  function handleUpdateClick() {
    showUpdateDialog(todo);
  }

  // ==== EVENT HANDLERS ====

  return (
    <Card
      className="todoCard"
      sx={{
        minWidth: 275,
        backgroundColor: "#283593",
        color: "white",
        marginTop: 5,
      }}
    >
      <CardContent>
        <Grid container spacing={1}>
          <Grid item xs={8}>
            <Typography
              variant="h5"
              sx={{
                textAlign: "right",
                textDecoration: todo.isCompleted ? "line-through" : "none",
              }}
            >
              {todo.title}
            </Typography>
            <Typography variant="h6" sx={{ textAlign: "right" }}>
              {todo.details}
            </Typography>
          </Grid>
          <Grid
            item
            xs={4}
            display="flex"
            justifyContent="space-around"
            alignItems="center"
          >
            {/* ACTION BUTTON */}

            {/* CHECK ICON BUTTON */}
            <IconButton
              className="iconButton"
              aria-label="delete"
              style={{
                color: todo.isCompleted ? "white" : "#8bc34a",
                backgroundColor: todo.isCompleted ? "#8bc34a" : "white",
                border: "solid #8bc34a 3px",
              }}
              onClick={() => {
                handleCheckClick();
              }}
            >
              <CheckIcon />
            </IconButton>
            {/* === CHECK ICON BUTTON === */}

            {/* UPDATE BUTTON */}
            <IconButton
              onClick={handleUpdateClick}
              className="iconButton"
              aria-label="delete"
              style={{
                color: "#1769aa",
                backgroundColor: "white",
                border: "solid #1769aa 3px",
              }}
            >
              <ModeEditOutlineOutlinedIcon />
            </IconButton>
            {/* === UPDATE BUTTON ===*/}

            {/* DELETE ICON BUTTON */}
            <IconButton
              className="iconButton"
              aria-label="delete"
              style={{
                color: "#b23c17",
                backgroundColor: "white",
                border: "solid #b23c17 3px",
              }}
              onClick={handleDeleteClick}
            >
              <DeleteOutlineOutlinedIcon />
            </IconButton>
            {/* === DELETE ICON BUTTON === */}
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}
