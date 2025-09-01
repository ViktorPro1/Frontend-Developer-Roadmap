const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Функція відмалювати список
function renderTasks() {
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
      <span class="${task.done ? "done" : ""}">${task.text}</span>
      <div>
        <button onclick="toggleTask(${index})">✔</button>
        <button onclick="deleteTask(${index})">✖</button>
      </div>
    `;
        taskList.appendChild(li);
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Додати нову задачу
addTaskBtn.addEventListener("click", () => {
    if (taskInput.value.trim() !== "") {
        tasks.push({ text: taskInput.value, done: false });
        taskInput.value = "";
        renderTasks();
    }
});

// Позначити виконаним
function toggleTask(index) {
    tasks[index].done = !tasks[index].done;
    renderTasks();
}

// Видалити задачу
function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

// Запуск при завантаженні
renderTasks();
