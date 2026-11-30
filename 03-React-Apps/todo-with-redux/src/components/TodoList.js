import * as React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import ToggleButton from "@mui/material/ToggleButton";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";

import Todo from "./Todo";


// DIALOG
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

// OTHER
import { useState, useEffect, useMemo } from "react";


// REDUX
import { useDispatch, useSelector } from "react-redux";
import { addTodo, updateTodo, deleteTodo, getTodo } from "../redux/todosSlice";
import { show } from "../redux/toastSlice";



export default function TodoList() {

  // REDUX

  const todos = useSelector((state) => {
    return state.todos;
  });
  const dispatch = useDispatch();

  
  

  // === CUSTOOM HOOKS ===
  
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [titleInput, setTitleInput] = useState("");
  const [displayTodosType, setDisplayTodoType] = useState("all");
  const [dialogTodo, setDialogTodo] = useState("");
  const [showUpdateDialog, setShowUpdateDialog] = useState(false);


  // Todo To Display
  let todosToBeRender = todos;
  

  // Filteration Arrays

  const completedTodos = useMemo(() => {
    return todos.filter((t) => {
      return t.isCompleted;
    });
  }, [todos]);

  const notCompletedTodos = useMemo(() => {
    return todos.filter((t) => {
      return !t.isCompleted;
    });
  }, [todos]);

  // Determind Witch todos should be displayed
  if (displayTodosType === "completed") {
    todosToBeRender = completedTodos;
  } else if (displayTodosType === "non-completed") {
    todosToBeRender = notCompletedTodos;
  } else {
    todosToBeRender = todos;
  }

  function ChangeDisplayType(e) {
    setDisplayTodoType(e.target.value);
  }

  useEffect(() => {
    dispatch(getTodo());
  }, [dispatch]);

  function handleAddClick() {
    dispatch(addTodo({
      newTitle : titleInput
    }));
    setTitleInput("");
    dispatch(show("تمت الإضافة بنجاح"));
  }

  // DIALOG FUCNTIONS
  function openDeleteDialog(todo) {
    setDialogTodo(todo);
    setShowDeleteDialog(true);
  }
  function openUpdateDialog(todo) {
    setDialogTodo(todo);
    setShowUpdateDialog(true);
  }

  function handleDeleteDialogClose() {
    setShowDeleteDialog(false);
  }

  function handleDeleteConfirm() {
    
    dispatch(deleteTodo(dialogTodo));
    setShowDeleteDialog(false);
    dispatch(show("تمت الحذف بنجاح"));
  }

  function handleUpdateDialogClose() {
    setShowUpdateDialog(false);
  }

  function handleUpdateConfirm() {
    dispatch(updateTodo(dialogTodo));
    setShowUpdateDialog(false);
    dispatch(show("تمت التحديث بنجاح"));
  }

  const todosJsx = todosToBeRender.map((t) => {
    return <Todo key={t.id} todo={t} showDeleteDialog={openDeleteDialog} showUpdateDialog={openUpdateDialog}/>;
  });
  return (
    <>
      {/* DELETE DIALOG  */}
      <Dialog
        style={{ direction: "rtl" }}
        open={showDeleteDialog}
        onClose={handleDeleteDialogClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        role="alertdialog"
      >
        <DialogTitle id="alert-dialog-title">
          هل أنت متأكد من رغبتك في حذف هذه المهمة؟
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            لا يمكنك التراجع عن الحذف بعد إتمامه
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteDialogClose}>إغلاق</Button>
          <Button autoFocus onClick={handleDeleteConfirm}>
            نعم قم بالحذف
          </Button>
        </DialogActions>
      </Dialog>
      {/* === DELETE DIALOG === */}

      {/* UPDATE DIALOG  */}
      <Dialog
        style={{ direction: "rtl" }}
        open={showUpdateDialog}
        onClose={handleUpdateDialogClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        role="alertdialog"
      >
        <DialogTitle id="alert-dialog-title">تعديل المهمة</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            id="name"
            label="عنوان المهمة"
            fullWidth
            variant="standard"
            value={dialogTodo.title}
            onChange={(e) => {
              setDialogTodo({ ...dialogTodo, title: e.target.value });
            }}
          />
          <TextField
            autoFocus
            margin="dense"
            id="name"
            label="التفاصيل"
            fullWidth
            variant="standard"
            value={dialogTodo.details}
            onChange={(e) => {
              setDialogTodo({ ...dialogTodo, details: e.target.value });
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleUpdateDialogClose}>إغلاق</Button>
          <Button autoFocus onClick={handleUpdateConfirm}>
            تأكيد
          </Button>
        </DialogActions>
      </Dialog>
      {/* === UPDATE DIALOG === */}

      <Container maxWidth="sm">
        <Card
          sx={{ minWidth: 275 }}
          style={{
            maxHeight: "80vh",
            overflow: "scroll",
          }}
        >
          <CardContent>
            <Typography variant="h2" style={{ fontWeight: "bold" }}>
              مهامي
            </Typography>

            <Divider />

            {/*FILTER BUTTONS*/}
            <ToggleButtonGroup
              value={displayTodosType}
              style={{ direction: "ltr", marginTop: "30px" }}
              exclusive
              onChange={ChangeDisplayType}
              aria-label="text alignment"
              color="primary"
            >
              <ToggleButton value="non-completed">الغير منجز</ToggleButton>
              <ToggleButton value="completed">المنجز</ToggleButton>
              <ToggleButton value="all">الكل</ToggleButton>
              
            </ToggleButtonGroup>
            {/* ==== FILTER BUTTONS ==== */}

            {/* ALL TODOS */}
            {todosJsx}
            {/* === ALL TODOS === */}

            {/* INPUT + ADD BUTTON */}
            <Grid container style={{ marginTop: "20px" }} spacing={2}>
              <Grid
                item
                xs={8}
                display="flex"
                justifyContent="space-around"
                alignItems="center"
              >
                <TextField
                  id="outlined-basic"
                  label="عنوان المهمة"
                  variant="outlined"
                  style={{ width: "100%" }}
                  value={titleInput}
                  onChange={(e) => {
                    setTitleInput(e.target.value);
                  }}
                />
              </Grid>

              <Grid
                item
                xs={4}
                display="flex"
                justifyContent="space-around"
                alignItems="center"
              >
                <Button
                  variant="contained"
                  style={{ height: "100%", width: "100%" }}
                  onClick={() => {
                    handleAddClick();
                  }}
                  disabled={titleInput.length === 0}
                >
                  إضافة
                </Button>
              </Grid>
            </Grid>
            {/* END INPUT + ADD BUTTON */}
          </CardContent>
        </Card>
      </Container>
    </>
  );
}
