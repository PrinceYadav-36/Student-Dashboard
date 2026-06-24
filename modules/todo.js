export function setupTodo()
{
let tasks = [];

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

function loadTasks(){

  const storedTasks = localStorage.getItem("tasks");

  if(storedTasks){

    tasks = JSON.parse(storedTasks);

    renderTasks();
  }
}

function saveTasks(){

  localStorage.setItem("tasks",JSON.stringify(tasks));

}

function renderTasks(){

  taskList.innerHTML = "";

  tasks.forEach((task,index)=>{

    const li = document.createElement("li");
    li.classList.add("task-item");
    const span = document.createElement("span");

    span.textContent = task.text;

    if(task.completed){

      span.classList.add("completed");

    }

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "✓";

    completeBtn.classList.add(
      "complete-btn"
    );

    completeBtn.addEventListener(
      "click",
      ()=>{

        tasks[index].completed =
        !tasks[index].completed;

        saveTasks();

        renderTasks();

      }
    );

    const deleteBtn =
    document.createElement("button");

    deleteBtn.textContent = "Delete";

    deleteBtn.classList.add(
      "delete-btn"
    );

    deleteBtn.addEventListener(
      "click",
      ()=>{

        tasks.splice(index,1);

        saveTasks();

        renderTasks();

      }
    );

    li.appendChild(span);

    li.appendChild(completeBtn);

    li.appendChild(deleteBtn);

    taskList.appendChild(li);

  });

}

function addTask(){

  const taskText =
  taskInput.value.trim();

  if(taskText === "") return;

  const newTask = {

    text: taskText,

    completed:false

  };

  tasks.push(newTask);

  saveTasks();

  renderTasks();

  taskInput.value = "";

}

addTaskBtn.addEventListener(
  "click",
  addTask
);

taskInput.addEventListener(
  "keydown",
  (e)=>{

    if(e.key === "Enter"){

      addTask();

    }

  }
);

loadTasks();
}