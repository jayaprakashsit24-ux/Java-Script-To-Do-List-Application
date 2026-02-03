let taskList = document.getElementById("taskList");
let taskInput = document.getElementById("taskInput");

// Load tasks from localStorage
document.addEventListener("DOMContentLoaded", loadTasks);

function addTask() {
    let taskText = taskInput.value.trim();
    if (taskText === "") return;

    createTask(taskText, false);
    saveTasks();
    taskInput.value = "";
}

function createTask(text, completed) {
    let li = document.createElement("li");
    li.textContent = text;

    if (completed) {
        li.classList.add("completed");
    }

    li.addEventListener("click", function () {
        li.classList.toggle("completed");
        saveTasks();
    });

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    deleteBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        li.remove();
        saveTasks();
    });

    li.appendChild(deleteBtn);
    taskList.appendChild(li);
}

function saveTasks() {
    let tasks = [];
    document.querySelectorAll("li").forEach(li => {
        tasks.push({
            text: li.firstChild.textContent,
            completed: li.classList.contains("completed")
        });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    let savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    savedTasks.forEach(task => {
        createTask(task.text, task.completed);
    });
}
