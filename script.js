let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function displayTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        if (currentFilter === "active" && task.completed) return;
        if (currentFilter === "completed" && !task.completed) return;

        const li = document.createElement("li");
        li.dataset.index = index;

        const span = document.createElement("span");
        span.textContent = task.text;
        span.dataset.action = "toggle";

        if (task.completed) {
            span.classList.add("completed");
        }

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.dataset.action = "edit";

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.dataset.action = "delete";

        li.append(span, editBtn, deleteBtn);
        taskList.appendChild(li);
    });
}

// ADD TASK
function addTask() {
    const text = taskInput.value.trim();

    if (!text) {
        alert("Please enter a task!");
        return;
    }

    tasks.push({ text, completed: false });

    taskInput.value = "";
    saveTasks();
    displayTasks();
}

addBtn.addEventListener("click", addTask);

// EVENT DELEGATION
taskList.addEventListener("click", function(event) {
    const li = event.target.closest("li");
    if (!li) return;

    const index = Number(li.dataset.index);
    const action = event.target.dataset.action;

    if (action === "toggle") {
        tasks[index].completed = !tasks[index].completed;
    }

    else if (action === "edit") {
        const updatedTask = prompt("Edit your task:", tasks[index].text);

        if (updatedTask && updatedTask.trim()) {
            tasks[index].text = updatedTask.trim();
        }
    }

    else if (action === "delete") {
        tasks.splice(index, 1);
    }

    else {
        return;
    }

    saveTasks();
    displayTasks();
});

// FILTER
document.querySelectorAll(".filters button").forEach(button => {
    button.addEventListener("click", function() {
        currentFilter = this.dataset.filter;
        displayTasks();
    });
});

displayTasks();