
let tasksContainer = document.querySelector('.container .tasks');
let addTaskButton = document.querySelector('.container .form .add');
let inputField = document.querySelector('.container .form .input');
let taskCount = 0;
let taskComplete = 0;
let counterTaskSpan = document.querySelector('.container .counters .tasks-number');
let completeTaskSpan = document.querySelector('.container .counters .tasks-complete');
let completeAllButton = document.querySelector('.container .buttons .comp-all');
let deleteAllButton = document.querySelector('.container .buttons .del-all');

window.addEventListener('load',()=>{

   let tasksValues = JSON.parse(localStorage.getItem('tasks')) || [];

   tasksValues.forEach(value => {createTask(value); });

   calculateTasks();

   if(taskCount == 0){

      if(!document.querySelector('.container .tasks .task-nomsg')){

         createNoMsgTask();

      }

   }


   
});

addTaskButton.addEventListener('click',()=>{
  
   if(inputField.value === ''){

      Swal.fire('Warning',`Can't Add Empty Task`);
      return;

   }else{

      if(document.querySelector('.container .tasks .task-nomsg')){

            document.querySelector('.container .tasks .task-nomsg').remove();

      }
         

      let taskList = JSON.parse(window.localStorage.getItem("tasks")) || [];

      let isDuplicate = taskList.some(taskValue => taskValue.trim().toLowerCase() === inputField.value.trim().toLowerCase());

      if (isDuplicate) {
         
         Swal.fire('Warning',"The Task Is Already Exist");
         inputField.value = '';
         return;
      }

      createTask(inputField.value);

      taskList.push(inputField.value);

      window.localStorage.setItem("tasks",JSON.stringify(taskList));

      inputField.value = '';
      calculateTasks();


   }

});

// Function To Create No Message Task
function createNoMsgTask(){

      let mainDiv = document.createElement('div');
      mainDiv.classList.add('task-nomsg');
      mainDiv.textContent = 'No Task To Show';
   
      tasksContainer.appendChild(mainDiv);

}

// Function To Create Task
function createTask(value){

   let mainDiv = document.createElement('div');
   mainDiv.classList.add('task');

   let mainDivSpan = document.createElement('span');
   mainDivSpan.classList.add('text');
   mainDivSpan.textContent = value;

   let deleteButton = document.createElement('button');
   deleteButton.classList.add('del');
   deleteButton.textContent = 'Delete';

   mainDiv.appendChild(mainDivSpan);
   mainDiv.appendChild(deleteButton);
   tasksContainer.appendChild(mainDiv);

}


document.addEventListener('click',(e)=>{

   //Delete Task
   if(e.target.classList == 'del'){

      e.target.parentNode.remove();

      let tasks = JSON.parse(localStorage.getItem('tasks')) ||[];

      tasks = tasks.filter(value => value !== e.target.parentNode.firstChild.textContent);

      window.localStorage.setItem("tasks",JSON.stringify(tasks));

      calculateTasks();

      if(!document.querySelector('.container .tasks .task-nomsg') && taskCount == 0){

         createNoMsgTask();

      }




   }

   // Complete Task
   if(e.target.classList.contains('task')){

      e.target.classList.toggle('finish');
      calculateTasks();

   }

});

// Function To Calculate Tasks
function calculateTasks() {

  taskCount = document.querySelectorAll('.container .tasks .task').length;

  taskComplete = document.querySelectorAll('.container .tasks .finish').length;

  counterTaskSpan.textContent = `Tasks ${taskCount}`;
  completeTaskSpan.textContent = `Complete ${taskComplete}`;

}

// Function To Delete All Tasks
deleteAllButton.addEventListener('click',()=>{

   let tasksList = Array.from(document.querySelectorAll('.container .tasks .task'));

   tasksList.forEach((e)=>{

      e.remove();

   });
   window.localStorage.clear();
   createNoMsgTask();
   calculateTasks();
});

// Function To Complete All Tasks 
completeAllButton.addEventListener('click',()=>{

   let tasksList = Array.from(document.querySelectorAll('.container .tasks .task'));

   tasksList.forEach((e)=>{

      e.classList.toggle('finish');

   });

   calculateTasks();
});



