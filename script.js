
var tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();


function addTask() {

  var taskInput = document.getElementById("taskInput");

  var taskValue = taskInput.value;


  if (taskValue === "") {
    alert("Enter Task");
    return;
  }

  tasks.push(taskValue);

  localStorage.setItem("tasks", JSON.stringify(tasks));

  
  taskInput.value = "";

  displayTasks();
}


function displayTasks() {
  var taskList = document.getElementById("taskList");


  var tasksData = tasks.map(function (task, index) {
    return `
      <div class="task">
        <h3>${task}</h3>

        <button
          class="delete-btn"
          onclick="deleteTask(${index})"
        >
          Delete
        </button>
      </div>
    `;
  });

  taskList.innerHTML = tasksData.join("");
}

function deleteTask(index) {
  
  tasks = tasks.filter(function (task, i) {
    return i !== index;
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));

  displayTasks();
}