const API_URL = "https://697ccbc9889a1aecfeb3a2d3.mockapi.io/users";

const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const updateBtn = document.getElementById("update-btn");
const cancelBtn = document.getElementById("cancel-btn");
const updateControl = document.getElementById("update-controls");
const errorMessage = document.getElementById("error-message");
const loading = document.getElementById("loading");
const tasksList = document.getElementById("tasks-list");

let editingTaskId = null;

//Show Error Massage

function showError(message) {
  errorMessage.innerText = message;
  errorMessage.style.display = "block";
  setTimeout(() => {
    errorMessage.style.display = "none";
  }, 3000);
}
//Read and Fetch Operation

async function fetchFunction() {
  loading.style.display = "block";
  tasksList.innerHTML = "";

  try {
    const response = await fetch(API_URL);
    const tasks = await response.json();

    console.log(tasks);

    loading.style.display = "none";
    if (tasks.length === 0) {
      tasksList.innerHTML = `<div class="empty-state"> No Tasks F0und</div>`;
    }

    tasks.forEach((task) => {
      const li = createTaskElement(task);
      tasksList.appendChild(li);
    });
  } catch (error) {
    loading.style.display = "none";
    showError("field to load Data");
    console.log(error);
  }
}

function createTaskElement(task) {
  const li = document.createElement("li");
  li.className = "task-item";

  const completionBtn = task.compleate
    ? `<button class="btn-undone" onclick="toggleComplete('${task.id}', ${task.compleate})">Undo</button>`
    : `<button class="btn-done" onclick="toggleComplete('${task.id}', ${task.compleate})">DONE</button>`;

  li.innerHTML = `
    <div class="task-content">
            <div class="task-title">${task.title}</div>
            <div class="task-id">${task.id}</div>
          </div>

          <div class="task-actions">
            ${completionBtn}
            <button class="btn-edit" onclick="editTask('${task.id}', '${task.title}')">Edit</button>
            <button class="btn-delete" onclick="deleteTask(${task.id})">Delete</button>
          </div>
    `;
  return li;
}
//create new Task(CREATE)

async function createTask() {
  const title = taskInput.value;

  if (!title) {
    showError("Please enter a task title");
    return;
  }

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
        compleate: false,
      }),
    });
    if (response.ok) {
      taskInput.value = "";
      fetchFunction();
    }
  } catch (error) {
    loading.style.display = "none";
    showError("field to load Data");
    console.log(error);
  }
}
//Edit Task (Update)

function editTask(id, title) {
  editingTaskId = id;
  taskInput.value = title;

  addBtn.style.display = "none";
  updateControl.style.display = "block";

  taskInput.focus();
}
//update Task
function cancelEdit() {
  editingTaskId = null;
  taskInput.value = "";
  addBtn.style.display = "block";
  updateBtn.style.display = "none";
}
async function updateTask() {
  const title = taskInput.value;

  if (!title) {
    showError("Error catch on Update title");
    return;
  }
  try {
    const response = await fetch(`${API_URL}/${editingTaskId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
      }),
    });

    if (response.ok) {
      cancelEdit();
      fetchFunction();
      cancelBtn.style.display = "none";
    }
  } catch (error) {
    loading.style.display = "none";
    showError("error from update");
    console.log(error);
  }
}

async function toggleComplete(id, currentStatus) {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        compleate: !currentStatus,
      }),
    });
    if (response.ok) {
      fetchFunction();
    }
  } catch (error) {
    loading.style.display = "none";
    showError("error from Toggle");
    console.log(error);
  }
}

// DETEte Task
async function deleteTask(id) {
  if (!confirm("Are u sure you want to Delete this Task")) {
    return;
  }
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id,
      }),
    });
    if (response.ok) {
      fetchFunction();
    }
  } catch (error) {
    loading.style.display = "none";
    showError("error from Toggle");
    console.log(error);
  }
}

addBtn.addEventListener("click", createTask);
updateBtn.addEventListener("click", updateTask);
cancelBtn.addEventListener("click", cancelEdit);
fetchFunction();
