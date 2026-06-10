let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function displayTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {
        if (currentFilter === "completed") return task.completed;
        if (currentFilter === "pending") return !task.completed;
        return true;
    });

    filteredTasks.forEach((task) => {
        const index = tasks.indexOf(task);

        const li = document.createElement("li");

        li.innerHTML = `
            <div>
                <strong class="${task.completed ? "completed" : ""}">
                    ${task.name}
                </strong>
                <br>
                <small>📅 ${task.date || "No date"} ⏰ ${task.time || "No time"}</small>
            </div>

            <div class="task-buttons">
                <button class="complete-btn" onclick="toggleComplete(${index})">Complete</button>
                <button class="edit-btn" onclick="editTask(${index})">Edit</button>
                <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
            </div>
        `;

        taskList.appendChild(li);
    });

    updateCounter();
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    const taskInput = document.getElementById("taskInput");
    const taskDate = document.getElementById("taskDate");
    const taskTime = document.getElementById("taskTime");

    if (taskInput.value.trim() === "") {
        alert("Please enter a task");
        return;
    }

    tasks.push({
        name: taskInput.value,
        date: taskDate.value,
        time: taskTime.value,
        completed: false
    });

    taskInput.value = "";
    taskDate.value = "";
    taskTime.value = "";

    displayTasks();
}

function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    displayTasks();
}

function editTask(index) {
    const newTask = prompt("Edit your task:", tasks[index].name);

    if (newTask !== null && newTask.trim() !== "") {
        tasks[index].name = newTask;
        displayTasks();
    }
}

function deleteTask(index) {
    if(confirm("Are you sure you want to delete this task?")) {
        tasks.splice(index, 1);
        displayTasks();
    }
}

function filterTasks(filter) {
    currentFilter = filter;
    displayTasks();
}

function clearAllTasks() {
    tasks = [];
    displayTasks();
}

function updateCounter() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;

    document.getElementById("taskCounter").innerText =
        "Total: " + total + " | Completed: " + completed + " | Pending: " + pending;
}

displayTasks();
