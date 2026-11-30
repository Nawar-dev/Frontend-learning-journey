/*
  Students Tasks:
  [5] Add To Tasks To The Local Storage
*/

// Setting Up Variables
let theInput = document.querySelector(".add-task input");
let theAddButton = document.querySelector(".add-task .plus");
let tasksContainer = document.querySelector(".tasks-content");
let tasksCount = document.querySelector(".tasks-count span");
let tasksCompleted = document.querySelector(".tasks-completed span");
let deleteAll = document.querySelector(".task-stats .tasks-count .delete-all");
let completeAll = document.querySelector(".task-stats .tasks-completed .complete-all");

// Focus On Input Field
window.onload = function () {

  theInput.focus();

  let tasks = JSON.parse(localStorage.getItem('tasks'))||[];

  if(tasks.length > 0){

    document.querySelector(".no-tasks-message").remove();

    tasks.forEach(task => createTask(task));

  }else{

    // Check If Span With No Tasks Message Is Exist
    if (!document.body.contains(document.querySelector(".no-tasks-message"))) {

      // Create No Tasks Message
      createNoTasks();

    }
  }

  calculateTasks();

};

// Adding The Task
theAddButton.onclick = function () {

  // If Input is Empty
  if (theInput.value === '') {

    Swal.fire('Warning',`Can't Add Empty Task`);
    return;

  } else {

    // Check If The Task Is Already Exist
    let isExist = Array.from(document.querySelectorAll(".tasks-content .task-box")).some(task =>

      task.firstChild.nodeValue.trim().toLowerCase() === theInput.value.trim().toLowerCase()
      
    );

    console.log(isExist);

    if(isExist){
        Swal.fire({
          icon: 'warning',
          title: 'Duplicate Task',
          text: `"${theInput.value}" already exists!`,
          confirmButtonText: 'OK'
        });
        theInput.value = '';
        return;
    }

    let noTasksMsg = document.querySelector(".no-tasks-message");

    // Check If Span With No Tasks Message Is Exist
    if (document.body.contains(document.querySelector(".no-tasks-message"))) {

      // Remove No Tasks Message
      noTasksMsg.remove();

    }

    // Create Main Span Element
    let mainSpan = document.createElement("span");

    // Create Delete Button
    let deleteElement = document.createElement("span");

    // Create The Main Span Text
    let text = document.createTextNode(theInput.value);

    // Create The Delete Button Text
    let deleteText = document.createTextNode("Delete");

    // Add Text To Main Span
    mainSpan.appendChild(text);

    // Add Class To Main Span
    mainSpan.className = 'task-box';

    // Add Text To Delete Button
    deleteElement.appendChild(deleteText);

    // Add Class To Delete Button
    deleteElement.className = 'delete';

    // Add Delete Button To Main Span
    mainSpan.appendChild(deleteElement);

    // Add The Task To The Container
    tasksContainer.appendChild(mainSpan);

    //Local Storage
    let tasks = JSON.parse(localStorage.getItem('tasks'))||[];
    tasks.push(theInput.value.trim());
    localStorage.setItem('tasks',JSON.stringify(tasks));

    // Empty The Input
    theInput.value = '';

    // Focus On Field
    theInput.focus();

    // Calculate Tasks
    calculateTasks();

  }

};

document.addEventListener('click', function (e) {

  // Delete Task
  if (e.target.className == 'delete') {

    // Remove Current Task
    e.target.parentNode.remove();

    // Remove From Local Storage
    let tasks = JSON.parse(window.localStorage.getItem("tasks")) || [];

    tasks = tasks.filter(t => t !== e.target.parentNode.firstChild.nodeValue);

    window.localStorage.setItem("tasks",JSON.stringify(tasks));

    // Check Number Of Tasks Inside The Container
    if (tasksContainer.childElementCount == 0) {

      createNoTasks();

    }

  }

  // Finish Task
  if (e.target.classList.contains('task-box')) {

    // Toggle Class 'finished'
    e.target.classList.toggle("finished");

  }

  // Calculate Tasks
  calculateTasks();

});

// Function To Create No Tasks Message
function createNoTasks() {

  // Create Message Span Element
  let msgSpan = document.createElement("span");

  // Create The Text Message
  let msgText = document.createTextNode("No Tasks To Show");

  // Add Text To Message Span Element
  msgSpan.appendChild(msgText);

  // Add Class To Message Span
  msgSpan.className = 'no-tasks-message';

  // Append The Message Span Element To The Task Container
  tasksContainer.appendChild(msgSpan);

}

// Function To Calculate Tasks
function calculateTasks() {

  // Calculate All Tasks
  tasksCount.innerHTML = document.querySelectorAll('.tasks-content .task-box').length;

  // Calculate Completed Tasks
  tasksCompleted.innerHTML = document.querySelectorAll('.tasks-content .finished').length;

}

// Function To Delete All Tasks

deleteAll.addEventListener('click',()=>{

  window.localStorage.removeItem('tasks');

  document.querySelectorAll('.tasks-content .task-box').forEach((el)=>{

      el.remove();

  });

    // Check If Span With No Tasks Message Is Exist
    if (!document.body.contains(document.querySelector(".no-tasks-message"))) {

      // Create No Tasks Message
      createNoTasks();

    }

});

// Function To Finished All Tasks

completeAll.addEventListener('click',()=>{
    
  document.querySelectorAll('.tasks-content .task-box').forEach((el)=>{

      el.classList.toggle('finished');

  });

});

// Function Create Task 

function createTask(taskValue){

    // Create Main Span Element
    let mainSpan = document.createElement("span");

    // Create Delete Button
    let deleteElement = document.createElement("span");

    // Create The Main Span Text
    let text = document.createTextNode(taskValue);

    // Create The Delete Button Text
    let deleteText = document.createTextNode("Delete");

    // Add Text To Main Span
    mainSpan.appendChild(text);

    // Add Class To Main Span
    mainSpan.className = 'task-box';

    // Add Text To Delete Button
    deleteElement.appendChild(deleteText);

    // Add Class To Delete Button
    deleteElement.className = 'delete';

    // Add Delete Button To Main Span
    mainSpan.appendChild(deleteElement);

    // Add The Task To The Container
    tasksContainer.appendChild(mainSpan);

}